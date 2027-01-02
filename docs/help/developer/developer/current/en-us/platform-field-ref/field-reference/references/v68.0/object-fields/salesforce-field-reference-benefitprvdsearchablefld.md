---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cce031412c373842087dec96c2b884150d328e647aba05445933742e67439c8
title: BenefitPrvdSearchableFld
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-benefitprvdsearchablefld.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-benefitprvdsearchablefld.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae28f3568011a0d471ed9f56792de624fd1bc500491771687a84697b45d163f8
products:
  - Salesforce Platform
---

# BenefitPrvdSearchableFld

Represents a collection of denormalized data from certain fields in the Provider Management data model. Provider search queries this object instead of multiple objects, which improves search performance. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BenefitPrvdSearchableFld in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BenefitId`|Benefit ID|reference| |18| | |
|`BenefitName`|Benefit Name|string| |255| | |
|`BenefitTypeId`|Benefit Type ID|reference| |18| | |
|`BenefitTypeName`|Benefit Type Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FacilityAddress`|Facility Address|location|0|0|0|0|
|`FacilityAddressLatitude`|Facility Address Latitude|double| | |18|15|
|`FacilityAddressLongitude`|Facility Address Longitude|double| | |18|15|
|`FacilityGeoLocationId`|Location ID|reference| |18| | |
|`FacilityId`|Healthcare Practitioner Facility ID|reference| |18| | |
|`FacilityName`|Facility Name|string| |255| | |
|`FacilityPhone`|Facility Phone|phone| |40| | |
|`GenderRestriction`|Gender Restriction|string| |255| | |
|`HighestAgeServed`|Highest Age Served|int|9| | | |
|`Id`|Benefit Provider Searchable Field ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LicenseJurisdictionCountry`|License Jurisdiction Country|textarea| |4000| | |
|`LicenseJurisdictionRegion`|License Jurisdiction Region|textarea| |4000| | |
|`LicenseJurisdictionState`|License Jurisdiction State|textarea| |4000| | |
|`LicenseName`|License Name|textarea| |4000| | |
|`LicenseStatus`|License Status|textarea| |4000| | |
|`LowestAgeServed`|Lowest Age Served|int|9| | | |
|`Name`|Name|string| |255| | |
|`NationalProviderIdentifier`|National Provider Identifier|string| |255| | |
|`OperatingDaysList`|Operating Days List|textarea| |4000| | |
|`OperatingHoursId`|Operating Hour ID|reference| |18| | |
|`OperatingTimeSlotList`|Operating Time Slot List|textarea| |4000| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PractitionerCertificationType`|Practitioner Certification Type|textarea| |4000| | |
|`ProviderEducationLevel`|Provider Education Level|textarea| |4000| | |
|`ProviderGender`|Provider Gender|string| |255| | |
|`ProviderId`|Healthcare Provider ID|reference| |18| | |
|`ProviderName`|Provider Name|string| |255| | |
|`ProviderPhotoUrl`|Provider Photo URL|string| |255| | |
|`ProviderType`|Provider Type|string| |255| | |
|`SpecialtyId`|Care Specialty ID|reference| |18| | |
|`SpecialtyName`|Specialty Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UniqueKey`|Unique Key|string| |255| | |

## BenefitPrvdSearchableFldHistory

History for tracked fields of BenefitPrvdSearchableFld.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BenefitPrvdSearchableFldId`|Benefit Provider Searchable Field ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Benefit Provider Searchable Field History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## BenefitPrvdSearchableFldShare

Sharing for BenefitPrvdSearchableFld.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

