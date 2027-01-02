---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1eb344bbe2854714b2aa680ede6329ada576162cb9b71c76e88cb1fc5408e73
title: GeneralLedgerJrnlEntryRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-generalledgerjrnlentryrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-generalledgerjrnlentryrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b38fc74372e4332da8548f0f07f799b4530e692847a2d07d7062d816373993e5
products:
  - Salesforce Platform
---

# GeneralLedgerJrnlEntryRule

Represents information about the transaction journal entry rule, based on which transaction journals are created for the selected credit and debit general ledger accounts, transaction amount field, and percentage. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see GeneralLedgerJrnlEntryRule in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditGeneralLedgerAccountId`|General Ledger Account ID|reference| |18| | |
|`DebitGeneralLedgerAccountId`|General Ledger Account ID|reference| |18| | |
|`GeneralLedgerAcctAsgntRuleId`|General Ledger Account Assignment Rule ID|reference| |18| | |
|`Id`|General Ledger Account Assignment Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JournalEntryRuleName`|Name|string| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Percentage`|Percentage|percent| | |5|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TransactionAmountField`|Transaction Amount Field|string| |40| | |

## GeneralLedgerJrnlEntryRuleHistory

History for tracked fields of GeneralLedgerJrnlEntryRule.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GeneralLedgerJrnlEntryRuleId`|General Ledger Account Assignment Rule ID|reference| |18| | |
|`Id`|General Ledger Journal Entry Rule History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

