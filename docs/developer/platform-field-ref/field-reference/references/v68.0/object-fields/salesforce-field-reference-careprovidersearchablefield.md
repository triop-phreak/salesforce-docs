---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac67ddc230c3064732df9d26c2d33078c5ae5a9d4d8e9780495ed7c35e04e668
title: CareProviderSearchableField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-careprovidersearchablefield.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-careprovidersearchablefield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 987bc21a6766ffb5b77d9c6883293f10f42f41a586d4965d6e6ecc7817e170f2
products:
  - Salesforce Platform
---

# CareProviderSearchableField

This object holds denormalized data from certain fields in the Provider Relationship Management data model. Provider search APIs query this object instead of multiple objects, which improves search performance. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CareProviderSearchableField in the *Agentforce Health Developer Guide* and *Agentforce Life Sciences Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CertificationType`|Certification Type|textarea| |4000| | |
|`Condition`|Condition|textarea| |4000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomRank__c`|CustomRank|string| |2| | |
|`EducationType`|Education Type|textarea| |4000| | |
|`FacilityAddress`|Address|address| | | | |
|`FacilityCity`|Facility City|string| |40| | |
|`FacilityCountry`|Facility Country|string| |80| | |
|`FacilityGeocodeAccuracy`|Facility Geocode Accuracy|picklist| |40| | |
|`FacilityId`|Account ID|reference| |18| | |
|`FacilityLatitude`|Facility Latitude|double| | |18|15|
|`FacilityLongitude`|Facility Longitude|double| | |18|15|
|`FacilityName`|Facility Name|string| |255| | |
|`FacilityPhone`|Facility Phone|phone| |40| | |
|`FacilityPostalCode`|Facility Postal Code|string| |20| | |
|`FacilityState`|Facility State|string| |80| | |
|`FacilityStreet`|Facility Street|textarea| |255| | |
|`GenderRestriction`|Gender Restriction|string| |255| | |
|`Id`|Care Provider Search Data ID|id| |18| | |
|`IsAcceptingNewPatients`|Accepts new patients|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsHandicapAccess`|Accessible|boolean| | | | |
|`IsUpdateNeeded`|Update Needed|boolean| | | | |
|`LanguagesSpoken`|Languages Spoken|textarea| |4000| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LicenseJurisdictionCountry`|License Jurisdiction Country|textarea| |4000| | |
|`LicenseJurisdictionRegion`|License Jurisdiction Region|textarea| |4000| | |
|`LicenseJurisdictionState`|License Jurisdiction State|textarea| |4000| | |
|`LicenseName`|License Name|textarea| |4000| | |
|`LicenseStatus`|License Status|textarea| |4000| | |
|`Name`|Care Provider Searchable Field Name|string| |255| | |
|`NationalProviderIdentifier`|National Provider Identifier|string| |255| | |
|`OperatingHoursId`|Operating Hour ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PhotoUrl`|Photo URL|string| |255| | |
|`PlanType`|Plan Type|textarea| |4000| | |
|`ProviderGender`|Provider Gender|string| |255| | |
|`ProviderId`|Healthcare Provider ID|reference| |18| | |
|`ProviderName`|Provider Name|string| |255| | |
|`ProviderType`|Provider Type|string| |255| | |
|`Service`|Service|textarea| |4000| | |
|`ServiceCode`|Service Code|textarea| |4000| | |
|`Specialty`|Specialty|textarea| |4000| | |
|`SubSpecialty`|Subspecialty|textarea| |4000| | |
|`SyncLogRecord`|Provider Search Sync Log ID|string| |25| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UniqueKey`|Unique Key|string| |255| | |

## CareProviderSearchableFieldFeed

Feed tracking for CareProviderSearchableField.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## CareProviderSearchableFieldHistory

History for tracked fields of CareProviderSearchableField.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareProviderSearchableFieldId`|Care Provider Search Data ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Care Provider Searchable Field History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## CareProviderSearchableFieldShare

Sharing for CareProviderSearchableField.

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

