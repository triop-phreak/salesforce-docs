---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85bc9f0b2fc09ef1fbc115b8039101fe47e53f097798b9887c37c7decef61e9c
title: Benefit Provider Searchable Field DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefitprvdsearchableflddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitprvdsearchableflddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f99caa16c350fc43b5d4569d863b19d3ec0d6273a8493aae2506b492a0f32693
products:
  - Data 360
---
# Benefit Provider Searchable Field DMO

## Object Properties

**Object API Name:** `ssot__BenefitPrvdSearchableFld__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BenefitId** has a FOREIGNKEY relationship with the [Benefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdmo-dmo.md) `Id` field.
- **FacilityGeoLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **BenefitTypeId** has a FOREIGNKEY relationship with the [Benefit Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefittypedmo-dmo.md) `Id` field.
- **LicenseJurisdictionStateId** has a FOREIGNKEY relationship with the [State Province DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stateprovincedmo-dmo.md) `Id` field.
- **FacilityId** has a FOREIGNKEY relationship with the [Healthcare Practitioner Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarepractitionerfacilitydmo-dmo.md) `Id` field.
- **OperatingHoursId** has a FOREIGNKEY relationship with the [Operating Hours DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-operatinghoursdmo-dmo.md) `Id` field.
- **ProviderId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **SpecialtyId** has a FOREIGNKEY relationship with the [Care Specialty DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carespecialtydmo-dmo.md) `Id` field.


## Fields

- [BenefitId](#benefitid)
- [BenefitName](#benefitname)
- [BenefitTypeId](#benefittypeid)
- [BenefitTypeName](#benefittypename)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FacilityGeoLocationId](#facilitygeolocationid)
- [FacilityId](#facilityid)
- [FacilityName](#facilityname)
- [FacilityPhone](#facilityphone)
- [GenderRestrictionDescription](#genderrestrictiondescription)
- [HighestAgeServedNumber](#highestageservednumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BenefitId](#kq_benefitid)
- [KQ_BenefitTypeId](#kq_benefittypeid)
- [KQ_FacilityGeoLocationId](#kq_facilitygeolocationid)
- [KQ_FacilityId](#kq_facilityid)
- [KQ_Id](#kq_id)
- [KQ_LicenseJurisdictionStateId](#kq_licensejurisdictionstateid)
- [KQ_OperatingHoursId](#kq_operatinghoursid)
- [KQ_ProviderId](#kq_providerid)
- [KQ_SpecialtyId](#kq_specialtyid)
- [Latitude](#latitude)
- [LicenseJurisdictionCountry](#licensejurisdictioncountry)
- [LicenseJurisdictionRegion](#licensejurisdictionregion)
- [LicenseJurisdictionStateId](#licensejurisdictionstateid)
- [LicenseName](#licensename)
- [LicenseStatus](#licensestatus)
- [Longitude](#longitude)
- [LowestAgeServedNumber](#lowestageservednumber)
- [Name](#name)
- [NationalProviderIdentifier](#nationalprovideridentifier)
- [OperatingDaysList](#operatingdayslist)
- [OperatingHoursId](#operatinghoursid)
- [OperatingTimeSlotList](#operatingtimeslotlist)
- [PractitionerCertificationType](#practitionercertificationtype)
- [ProviderEducationLevel](#providereducationlevel)
- [ProviderGender](#providergender)
- [ProviderId](#providerid)
- [ProviderName](#providername)
- [ProviderPhotoUrl](#providerphotourl)
- [ProviderSpeciality](#providerspeciality)
- [ProviderType](#providertype)
- [SpecialtyId](#specialtyid)
- [SpecialtyName](#specialtyname)
- [UniqueKeyText](#uniquekeytext)

### BenefitId

- **Field API Name:** `ssot__BenefitId__c`
- **Data Type:** TEXT
- **Description:** The benefit associated with the provider.

### BenefitName

- **Field API Name:** `ssot__BenefitName__c`
- **Data Type:** TEXT
- **Description:** The name of the benefit associated with the provider.

### BenefitTypeId

- **Field API Name:** `ssot__BenefitTypeId__c`
- **Data Type:** TEXT
- **Description:** The benefit type associated with the provider.

### BenefitTypeName

- **Field API Name:** `ssot__BenefitTypeName__c`
- **Data Type:** TEXT
- **Description:** The name of the benefit type associated with the provider.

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

### FacilityGeoLocationId

- **Field API Name:** `ssot__FacilityGeoLocationId__c`
- **Data Type:** TEXT
- **Description:** The geolocation of the facility.

### FacilityId

- **Field API Name:** `ssot__FacilityId__c`
- **Data Type:** TEXT
- **Description:** The facility associated with the practitioner.

### FacilityName

- **Field API Name:** `ssot__FacilityName__c`
- **Data Type:** TEXT
- **Description:** The name of the facility where the service is being provided.

### FacilityPhone

- **Field API Name:** `ssot__FacilityPhone__c`
- **Data Type:** TEXT
- **Description:** The primary phone number of the facility.

### GenderRestrictionDescription

- **Field API Name:** `ssot__GenderRestrictionDescription__c`
- **Data Type:** TEXT
- **Description:** The gender preference specified by the physician for their patients.

### HighestAgeServedNumber

- **Field API Name:** `ssot__HighestAgeServedNumber__c`
- **Data Type:** DOUBLE
- **Description:** The highest age of patients that the practitioner sees at the facility.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this BenefitPrvdSearchableFld record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BenefitId

- **Field API Name:** `KQ_BenefitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitId

### KQ_BenefitTypeId

- **Field API Name:** `KQ_BenefitTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitTypeId

### KQ_FacilityGeoLocationId

- **Field API Name:** `KQ_FacilityGeoLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FacilityGeoLocationId

### KQ_FacilityId

- **Field API Name:** `KQ_FacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FacilityId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LicenseJurisdictionStateId

- **Field API Name:** `KQ_LicenseJurisdictionStateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LicenseJurisdictionStateId

### KQ_OperatingHoursId

- **Field API Name:** `KQ_OperatingHoursId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OperatingHoursId

### KQ_ProviderId

- **Field API Name:** `KQ_ProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProviderId

### KQ_SpecialtyId

- **Field API Name:** `KQ_SpecialtyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SpecialtyId

### Latitude

- **Field API Name:** `ssot__Latitude__c`
- **Data Type:** TEXT
- **Description:** Latitude of the provider facility.

### LicenseJurisdictionCountry

- **Field API Name:** `ssot__LicenseJurisdictionCountry__c`
- **Data Type:** TEXT
- **Description:** The country where the license of the provider is registered.

### LicenseJurisdictionRegion

- **Field API Name:** `ssot__LicenseJurisdictionRegion__c`
- **Data Type:** TEXT
- **Description:** The region where the license of the provider is registered.

### LicenseJurisdictionStateId

- **Field API Name:** `ssot__LicenseJurisdictionStateId__c`
- **Data Type:** TEXT
- **Description:** The state where the license of the provider is registered.

### LicenseName

- **Field API Name:** `ssot__LicenseName__c`
- **Data Type:** TEXT
- **Description:** The name of the license given to the provider.

### LicenseStatus

- **Field API Name:** `ssot__LicenseStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the license given to the provider.

### Longitude

- **Field API Name:** `ssot__Longitude__c`
- **Data Type:** TEXT
- **Description:** Latitude of the provider facility.

### LowestAgeServedNumber

- **Field API Name:** `ssot__LowestAgeServedNumber__c`
- **Data Type:** DOUBLE
- **Description:** The lowest age of patients that the practitioner sees at the facility.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the benefit provider searchable field.

### NationalProviderIdentifier

- **Field API Name:** `ssot__NationalProviderIdentifier__c`
- **Data Type:** TEXT
- **Description:** The identifier for a provider from the National Plan and Provider Enumeration System.

### OperatingDaysList

- **Field API Name:** `ssot__OperatingDaysList__c`
- **Data Type:** TEXT
- **Description:** The list of days when the practitioner is available at the facility.

### OperatingHoursId

- **Field API Name:** `ssot__OperatingHoursId__c`
- **Data Type:** TEXT
- **Description:** Identifies a set of operating hours for the practitioner at a facility.

### OperatingTimeSlotList

- **Field API Name:** `ssot__OperatingTimeSlotList__c`
- **Data Type:** TEXT
- **Description:** The list of time slots when the practitioner is available at the facility on the operating days of the week.

### PractitionerCertificationType

- **Field API Name:** `ssot__PractitionerCertificationType__c`
- **Data Type:** TEXT
- **Description:** The type of certification obtained by the practitioner.

### ProviderEducationLevel

- **Field API Name:** `ssot__ProviderEducationLevel__c`
- **Data Type:** TEXT
- **Description:** The education level of a person in a provider role.

### ProviderGender

- **Field API Name:** `ssot__ProviderGender__c`
- **Data Type:** TEXT
- **Description:** The gender of the provider.

### ProviderId

- **Field API Name:** `ssot__ProviderId__c`
- **Data Type:** TEXT
- **Description:** The provider or practitioner facility.

### ProviderName

- **Field API Name:** `ssot__ProviderName__c`
- **Data Type:** TEXT
- **Description:** Name of the provider.

### ProviderPhotoUrl

- **Field API Name:** `ssot__ProviderPhotoUrl__c`
- **Data Type:** TEXT
- **Description:** The URL for the photograph of the provider or practitioner.

### ProviderSpeciality

- **Field API Name:** `ssot__ProviderSpeciality__c`
- **Data Type:** TEXT
- **Description:** Specialty of the provider.

### ProviderType

- **Field API Name:** `ssot__ProviderType__c`
- **Data Type:** TEXT
- **Description:** The type of the provider or facility.

### SpecialtyId

- **Field API Name:** `ssot__SpecialtyId__c`
- **Data Type:** TEXT
- **Description:** A specialty offered at the provider facility that's associated with the benefit provider searchable field.

### SpecialtyName

- **Field API Name:** `ssot__SpecialtyName__c`
- **Data Type:** TEXT
- **Description:** Name of the specialty offered at the provider facility that's associated with the benefit provider searchable field.

### UniqueKeyText

- **Field API Name:** `ssot__UniqueKeyText__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for a provider facility.
