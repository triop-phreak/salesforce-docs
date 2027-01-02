---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08d66f32abb498d1ed263fd648d2a2556279b9f94e021a06ca63823a69820e39
title: SurveyEmailBranding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-surveyemailbranding.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-surveyemailbranding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43a50a72ae191924376317011a4702dd0cfbba52b30e9ec0bb624f37bebb9104
products:
  - Salesforce Platform
---

# SurveyEmailBranding

Represents the configuration settings for invitation emails sent to survey participants for a particular survey.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SurveyEmailBranding](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyemailbranding.htm) in the *Object Reference for the Salesforce Platform* and *Salesforce Feedback Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Body`|Email Body|textarea| |4000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`FooterImageId`|Asset File ID|reference| |18| | |
|`FromEmailAddress`|Email From Address|email| |80| | |
|`HeaderImageId`|Asset File ID|reference| |18| | |
|`Id`|Survey Email Branding ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`Subject`|Email Subject|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

