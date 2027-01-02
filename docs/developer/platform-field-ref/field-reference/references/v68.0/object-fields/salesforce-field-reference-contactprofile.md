---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8db5cf983c7ae3994b2ad82845260b3b1125eb671773f39364fed74bb0e5971
title: ContactProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contactprofile.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contactprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5da459fcf9b2acfc8b09aff7657d1077afe2a76fa0d200be5bf00bfec3d79f24
products:
  - Salesforce Platform
---

# ContactProfile

Represents information about an individual, such as their ethnicity, citizenship, birth place, race, and so on.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ContactProfile in the *Agentforce Health Developer Guide*, *Education Cloud Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdvancementGraduationDate`|Advancement Graduation Date|date| | | | |
|`BirthCountryId`|Geo Country ID|reference| |18| | |
|`BirthPlace`|Birth Place|string| |255| | |
|`BirthSex`|Birth Sex|picklist| |255| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Ethnicity`|Ethnicity|picklist| |40| | |
|`GenerationalCohort`|Generational Cohort|picklist| |40| | |
|`HighestEducationLevel`|Highest Education Level|picklist| |40| | |
|`HousingStatus`|Housing Status|picklist| |40| | |
|`Id`|Contact Profile ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsFirstGenerationStudent`|Is First Generation Student|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LivingArrangementType`|Living Arrangement Type|picklist| |40| | |
|`Location`|Location|string| |255| | |
|`MilitaryBranch`|Military Branch|picklist| |40| | |
|`MilitaryService`|Military Service|picklist| |40| | |
|`Name`|Name|string| |255| | |
|`PrimaryCitizenshipId`|Geo Country ID|reference| |18| | |
|`PrimaryCitizenshipType`|Primary Citizenship Type|picklist| |255| | |
|`Race`|Race|multipicklist| |4099|0| |
|`ResidenceSubType`|Residence Subtype|picklist| |40| | |
|`ResidenceType`|Residence Type|picklist| |40| | |
|`SecondaryCitizenshipId`|Geo Country ID|reference| |18| | |
|`SecondaryCitizenshipType`|Secondary Citizenship Type|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TribalAffiliationType`|Tribal Affiliation Type|picklist| |40| | |
|`Website`|Website|url| |1000| | |

## ContactProfileFeed

Feed tracking for ContactProfile.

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

## ContactProfileHistory

History for tracked fields of ContactProfile.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContactProfileId`|Contact Profile ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Contact Profile History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

