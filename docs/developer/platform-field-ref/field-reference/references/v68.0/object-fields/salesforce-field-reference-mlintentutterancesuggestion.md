---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 444ad8578846c00fa4e7048c4e9f686dbeeb445c0ef44af9785791bf0b3a12be
title: MlIntentUtteranceSuggestion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-mlintentutterancesuggestion.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-mlintentutterancesuggestion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a45defc73a7d0bb08e3e565e6c4c0cdf2bf44aa64510acc790053e731209ee4
products:
  - Salesforce Platform
---

# MlIntentUtteranceSuggestion

Represents a customer input, used for training purposes in the feedback loop process of a conversation. Admins can add these inputs to the intent training model. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MlIntentUtteranceSuggestion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_mlintentutterancesuggestion.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConfigId`|Bot ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Intent Utterance Suggestion ID|id| |18| | |
|`IntentSuggestion`|Intent Suggestion|string| |80| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Language|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ReviewStatus`|Review Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Utterance`|Utterance|string| |255| | |
|`UtteranceCount`|Utterance Count|int|9| | | |

