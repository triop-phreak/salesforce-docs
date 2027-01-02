---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4c86bb7abc2b8f1f56d3fc0dbfb9d44f5e9176606266970678d1c29ac9a6545
title: LoyaltyLedgerTraceability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltyledgertraceability.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltyledgertraceability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be0e1f4f3f3acce944cab499d4227d072731b988c4ba02d31c0c137ba609bd70
products:
  - Salesforce Platform
---

# LoyaltyLedgerTraceability

Represents a tracker for the loyalty ledger. The debit ledger consumes points from the linked credit ledger for a member redemption or an accrual cancellation. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyLedgerTraceability in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionType`|Action Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditLoyaltyLedgerId`|Loyalty Ledger ID|reference| |18| | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DebitLoyaltyLedgerId`|Loyalty Ledger ID|reference| |18| | |
|`Id`|Traceability Loyalty Ledger ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramCurrencyId`|Currency ID|reference| |18| | |
|`LoyaltyProgramMemberId`|Loyalty Program Member ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Points`|Points|double| | |18|4|
|`ProcessingSequenceInfo`|Processing Sequence Information|textarea| |131072| | |
|`ProcessingStatus`|Processing Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoyaltyLedgerTraceabilityShare

Sharing for LoyaltyLedgerTraceability.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

