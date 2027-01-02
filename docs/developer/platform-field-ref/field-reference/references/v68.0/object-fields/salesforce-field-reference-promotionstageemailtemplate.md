---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4bc2b0c7a8a00092103485d4dacb16df8f200fac495a4609bcd6a58dac98bda
title: PromotionStageEmailTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-promotionstageemailtemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-promotionstageemailtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5508b11a3e3ed9080477d783f8f7fc9760b24def4b206491a4c3e5ff017c062
products:
  - Salesforce Platform
---

# PromotionStageEmailTemplate

Represents a junction between a promotion stage and an email template. When a referral promotion is created, an email template is associated with each stage of the promotion. You can customize the email template for each stage based on your company’s branding. This object is available in API version 59.0 and later. This object is available only for B2C referral programs.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PromotionStageEmailTemplate in the *Global Promotions Management Guide* and *Referral Marketing Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EmailCustomConfiguration`|Email Custom Configuration|textarea| |131072| | |
|`EmailTemplateId`|Email Template ID|reference| |18| | |
|`Id`|Promotion Stage Email Template ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PromotionStageId`|Promotion Stage ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

