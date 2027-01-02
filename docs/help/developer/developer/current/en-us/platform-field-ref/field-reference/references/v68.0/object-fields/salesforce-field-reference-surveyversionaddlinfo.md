---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c98f3eb3bc0259396fcbd0c59ed3e0785cacdc1ce8cda8e791da5153074a11f
title: SurveyVersionAddlInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-surveyversionaddlinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-surveyversionaddlinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d3ee8745bbe6b100159131d8b66bbd1cbe9d6fddaf0d86948ec820444bb0487
products:
  - Salesforce Platform
---

# SurveyVersionAddlInfo

Represents additional information about a survey version. This information defines the default settings of a survey version. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SurveyVersionAddlInfo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyversionaddlinfo.htm) in the *Object Reference for the Salesforce Platform* and *Salesforce Feedback Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmailSender`|Email Sender|textarea| |400| | |
|`EmailTemplateId`|Email Template ID|reference| |18| | |
|`EngagementContextMetadata`|Engagement Context Metadata|string| |255| | |
|`Id`|Survey Version Additional Info ID|id| |18| | |
|`InvitationSharingRole`|Invitation Sharing Role|picklist| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Language|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SurveyQuestionId`|Survey Question ID|reference| |18| | |
|`SurveyVersionId`|Survey Version ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

