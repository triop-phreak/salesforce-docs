---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40fd08866a747f2710b05a7683778ead29091e87f118bd24049af3b0c311deae
title: MsgChannelLanguageKeyword
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-msgchannellanguagekeyword.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-msgchannellanguagekeyword.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f5223b8ad2eb6302b23a81f6b4d9b8419917183ceee8f8e3b3d3cb55c2ed72b
products:
  - Salesforce Platform
---

# MsgChannelLanguageKeyword

Represents the consent configuration for a Messaging channel. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MsgChannelLanguageKeyword](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_msgchannellanguagekeyword.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomKeywords`|Custom Keywords|textarea| |500| | |
|`CustomResponse`|Custom Response|textarea| |32000| | |
|`DoubleOptInKeywords`|Double Opt-In Keywords|textarea| |500| | |
|`HelpKeywords`|Help Keywords|textarea| |500| | |
|`HelpResponse`|Help Response|textarea| |65536| | |
|`Id`|Messaging Channel Language Keyword ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Modified On|datetime| | | | |
|`MasterLanguage`|Language|textarea| |256| | |
|`MessagingChannelId`|Messaging Channel ID|reference| |18| | |
|`MessagingChannelUsageId`|Messaging Channel Usage ID|reference| |18| | |
|`OptInConfirmation`|Opt-In Confirmation|textarea| |65536| | |
|`OptInKeywords`|Opt-In Keywords|textarea| |500| | |
|`OptOutConfirmation`|Opt-Out Confirmation|textarea| |65536| | |
|`OptOutKeywords`|Opt-Out Keywords|textarea| |500| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

