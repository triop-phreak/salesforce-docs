---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51c064855da707fce6c90677710740a6f35669598f1132bd4bdb868163c590e5
title: JobPostingSearchableField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-jobpostingsearchablefield.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-jobpostingsearchablefield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f72925b4af6ab4286db5d6203744182494b6567f818787af4db67cda0c333a6
products:
  - Salesforce Platform
---

# JobPostingSearchableField

Object used for searching and Filtering published Job Postings. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see JobPostingSearchableField in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DepartmentName`|Department Name|string| |255| | |
|`EndDate`|End Date|date| | | | |
|`Geolocation`|Geolocation|location|0|0|0|0|
|`GeolocationLatitude`|Geolocation Latitude|double| | |18|15|
|`GeolocationLongitude`|Geolocation Longitude|double| | |18|15|
|`Id`|Job Posting Searchable Field ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LocationId`|Location ID|reference| |18| | |
|`LocationName`|Location Name|string| |255| | |
|`Name`|Name|string| |255| | |
|`OccupationGroupId`|Occupation Group ID|reference| |18| | |
|`OccupationGroupName`|Occupation Group Name|string| |255| | |
|`OccupationId`|Occupation ID|reference| |18| | |
|`OccupationName`|Occupation Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PayRange`|Pay Range|picklist| |255| | |
|`PositionDescription`|Position Description|textarea| |4000| | |
|`PositionSensitivity`|Position Sensitivity|picklist| |40| | |
|`PositionStatus`|Position Status|picklist| |40| | |
|`PositionTitle`|Position Title|string| |255| | |
|`PositionType`|Position Type|picklist| |40| | |
|`RecruitmentPostingId`|Recruitment Posting ID|reference| |18| | |
|`RecruitmentPostingName`|Recruitment Posting Name|string| |255| | |
|`RecruitmentRequisitionId`|Recruitment Requisition ID|reference| |18| | |
|`RequisitionIdentifier`|Requisition Identifier|string| |255| | |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UniqueKey`|Unique Key|string| |255| | |
|`VacancyCount`|Vacancy Count|int|9| | | |
|`WorkScheduleType`|Work Schedule Type|picklist| |40| | |

## JobPostingSearchableFieldShare

Sharing for JobPostingSearchableField.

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

