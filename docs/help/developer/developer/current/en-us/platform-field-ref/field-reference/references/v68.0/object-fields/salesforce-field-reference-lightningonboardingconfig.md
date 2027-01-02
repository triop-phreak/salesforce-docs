---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d97fe342d68979f0961f2342f0a475afb4430685497dc3cf974c235960e093d
title: LightningOnboardingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-lightningonboardingconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-lightningonboardingconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2aca7837723c9708e827dd24e35312f1803d03de89fccaf864432973b0a96fe
products:
  - Salesforce Platform
---

# LightningOnboardingConfig

Represents the feedback provided when users switch from Lightning Experience to Salesforce Classic. Admins can customize the question, how frequently the form appears, and where the feedback is stored in Chatter from the Adoption Assistance page in Lightning Experience Setup. Available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LightningOnboardingConfig](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_lightningonboardingconfig.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CollaborationGroupId`|Collaboration Group ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomQuestion`|Custom Question|textarea| |1000| | |
|`DeveloperName`|Name|string| |80| | |
|`FeedbackFormDaysFrequency`|Feedback Form Days Frequency|int|9| | | |
|`Id`|Lightning Onboarding Config ID|id| |18| | |
|`IsCustom`|Is Custom|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`PromptDelayTime`|Prompt Delay Time|int|9| | | |
|`SendFeedbackToSalesforce`|Send Feedback To Salesforce|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

