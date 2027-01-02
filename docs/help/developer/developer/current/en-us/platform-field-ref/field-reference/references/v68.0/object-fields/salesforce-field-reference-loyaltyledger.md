---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f8b017adf270531b04cffa5f22ecee631429fe934ff5d5cc2c7c475f5c1fc20
title: LoyaltyLedger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltyledger.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltyledger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f39446bf82ce1979b8adda729858297645151ec8df534b5314308493ed85331
products:
  - Salesforce Platform
---

# LoyaltyLedger

Records the points that have been credited or debited for a member across the transactions. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyLedger in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivityDate`|Activity Date|datetime| | | | |
|`AdditionalNotes`|Additional Notes|string| |255| | |
|`Correlation`|Correlation ID|string| |15| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EscrowPointsCreditDate`|Escrow Points Credit Date|date| | | | |
|`EventType`|Event Type|picklist| |40| | |
|`ExpiryDate`|Expiry Date|date| | | | |
|`Flow`|Flow ID|string| |15| | |
|`Id`|Loyalty Ledger ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramCurrencyId`|Currency ID|reference| |18| | |
|`LoyaltyProgramMemberId`|Loyalty Program Member ID|reference| |18| | |
|`Name`|Name|string| |30| | |
|`Points`|Points|double| | |18|4|
|`PromotionId`|Promotion ID|reference| |18| | |
|`SourceIdentifier`|Source Identifier|string| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TransactionJournalId`|Transaction Journal ID|reference| |18| | |

