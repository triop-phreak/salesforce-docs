---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a91ada58bf6f43e2eb88b812136d599cad0b2b32a88b2647b6a10817df9c938f
title: PromotionPartyUsageDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-promotionpartyusagedetail.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-promotionpartyusagedetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bddeba054175f5531081dd0a5990a63752c7c61960f50389d33f2a993a1fa928
products:
  - Salesforce Platform
---

# PromotionPartyUsageDetail

Represents the amount that's discounted by a promotion for a transaction journal. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PromotionPartyUsageDetail in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CouponId`|Coupon ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DiscountAmount`|Discount Amount|currency| | |18|2|
|`Id`|Promotion Party Usage Detail ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramMemberId`|Loyalty Program Member ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`PartyId`|Party ID|reference| |18| | |
|`PartyType`|Party Type|picklist| |255| | |
|`PromotionId`|Promotion ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TransactionJournalId`|Transaction Journal ID|reference| |18| | |

