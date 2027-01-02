---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab2f255edef2b6e54bc5b4986567a264f16c07939f02e2cacb2d38e700de14db
title: PromotionStageTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-promotionstagetemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-promotionstagetemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7027006584be8e362741f60df3696cbdea4f6c070c4a5c2c90b9bb0af7e2866d
products:
  - Salesforce Platform
---

# PromotionStageTemplate

Represents the reuseable configuration details of a promotion stage template. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PromotionStageTemplate in the *Referral Marketing Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`DeveloperName`|Developer Name|string| |255| | |
|`Id`|Promotion Stage Template ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PromotionTemplateId`|Promotion Template ID|reference| |18| | |
|`ReferredPartyJournalSubTypeId`|Journal Subtype ID|reference| |18| | |
|`ReferrerJournalSubTypeId`|Journal Subtype ID|reference| |18| | |
|`RewardRecipient`|Reward Recipient|multipicklist| |4099|0| |
|`SequenceNumber`|Sequence Number|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |40| | |

