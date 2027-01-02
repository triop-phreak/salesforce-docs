---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99f39526fd01eb0d650d88a1ffa5c2ffea6c86e2a6827193d833661be5fc7ce7
title: PromStageCommChannelTmpl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-promstagecommchanneltmpl.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-promstagecommchanneltmpl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7aa73b9cc9810adbb3ebcb39d0ae4ad2b14f06b666500d7c3c4ce91fd2672a0
products:
  - Salesforce Platform
---

# PromStageCommChannelTmpl

Represents a junction between promotion stage and communication channel template. This object is available in API version 63.0 and later. This object is available only for B2C referral programs.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PromStageCommChannelTmpl in the *Referral Marketing Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CommChannelTemplateId`|Communication Channel Template ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Promotion Stage Communication Channel Template ID|id| |18| | |
|`InternalOrgUnitCommChannelId`|Internal Organization Unit Communication Channel ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PromotionStageId`|Promotion Stage ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

