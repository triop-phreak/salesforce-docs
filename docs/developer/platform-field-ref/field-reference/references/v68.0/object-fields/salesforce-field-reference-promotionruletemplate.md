---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7fe3b761fcc30ce2d606ddf676c3555658528974c5a41bd30b3e228e5b80da2
title: PromotionRuleTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-promotionruletemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-promotionruletemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28971fc674d57e62dd59f10c5fa094c2e8efaa1563761bd0b9b26ea693da4528
products:
  - Salesforce Platform
---

# PromotionRuleTemplate

Represents the configuration of a promotion rule template. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PromotionRuleTemplate in the *Global Promotions Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|API Name|string| |255| | |
|`Category`|Category|string| |255| | |
|`Description`|Description|textarea| |1000| | |
|`ExternalId`|External ID|string| |255| | |
|`IconUrl`|Icon URL|url| |255| | |
|`Id`|Promotion Rule Template ID|id| |18| | |
|`JournalTypeId`|Journal Type ID|reference| |18| | |
|`Label`|Label|string| |255| | |
|`RuleConfiguration`|Rule Configuration|textarea| |131072| | |
|`RuleRewardConfiguration`|Rule Reward Configuration|textarea| |131072| | |

