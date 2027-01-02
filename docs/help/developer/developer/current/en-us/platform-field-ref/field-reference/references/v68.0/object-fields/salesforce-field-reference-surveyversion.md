---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51843f519b058864f71aa91fddc385c98f5b1f4c31407038bc2fecef7fd8df37
title: SurveyVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-surveyversion.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-surveyversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb00d9239d14845751ab4c9921a08295a576f8ee3e964428636f0a23874289ef
products:
  - Salesforce Platform
---

# SurveyVersion

Represents a version of a survey.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SurveyVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyversion.htm) in the *Object Reference for the Salesforce Platform* and *Salesforce Feedback Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BrandingSetId`|Branding Set ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |65535| | |
|`Id`|Survey Version ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsTemplate`|Template|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SurveyId`|Survey ID|reference| |18| | |
|`SurveyStatus`|Survey Status|picklist| |255| | |
|`SurveyStyleSetId`|Survey Style Set ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VersionNumber`|Version Number|int|9| | | |

