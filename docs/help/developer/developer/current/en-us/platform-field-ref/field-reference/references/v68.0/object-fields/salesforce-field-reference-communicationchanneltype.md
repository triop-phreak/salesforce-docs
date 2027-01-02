---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3339a50ffc6625215d42f3beaf82b83e80b9a220cec4eb0da209eb443a83c93d
title: CommunicationChannelType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-communicationchanneltype.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-communicationchanneltype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56da6a3c4b62fc7446385af5d5bcb2cfa0b793e5ee669633a544b8d63d97a27a
products:
  - Salesforce Platform
---

# CommunicationChannelType

Represents the type of communication channel such as WhatsApp, SMS, or Telegram. This object is available in API version 63.0 and later. This object is available only for B2C referral programs.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CommunicationChannelType in the *Referral Marketing Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChannelName`|Channel Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Communication Channel Type ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

