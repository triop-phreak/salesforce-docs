---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e992aa2c554a9b92d6ecd0d3056173cd5a4df76350235f0e255f84e1800f23ef
title: LoyaltyProgramPartnerLedger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltyprogrampartnerledger.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltyprogrampartnerledger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afafbc1e06aac6a67b16c8ef3b9619053a895c88891c97d3b5ac6da1c0d4d53a
products:
  - Salesforce Platform
---

# LoyaltyProgramPartnerLedger

Represents the ledger used by a loyalty program to credit points to or debit points from a prepaid partner's points pack or from a postpaid partner’s point balance. This ledger can also be used to add or deduct the monetary value of points from the partner's postpaid bill. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyProgramPartnerLedger in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivityDate`|Activity Date|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Loyalty Program Partner Ledger ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LoyaltyLedgerId`|Loyalty Ledger ID|reference| |18| | |
|`LoyaltyProgramMemberId`|Loyalty Program Member ID|reference| |18| | |
|`LoyaltyProgramPartnerId`|Loyalty Program Partner ID|reference| |18| | |
|`Points`|Points|double| | |18|4|
|`PromotionId`|Promotion ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TransactionJournalId`|Transaction Journal ID|reference| |18| | |
|`Type`|Type|picklist| |40| | |

