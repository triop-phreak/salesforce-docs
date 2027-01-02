---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11ce5953b7692e6f9a38933de0c26bfaf5b42ad080a998e406b2e50ec9353f7a
title: GeneralLdgrAcctPrdSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-generalldgracctprdsummary.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-generalldgracctprdsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b2526881efd234720474f747fe126c4045626d5c8876c741ecddeadaa0bb52b
products:
  - Salesforce Platform
---

# GeneralLdgrAcctPrdSummary

Represents a junction between a general ledger account and a legal entity accounting period. Stores information about the total credit amount, total debit amount, opening balance, and closing balance of a general ledger account for a specific legal entity accounting period. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see GeneralLdgrAcctPrdSummary in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ClosingBalanceAmount`|Closing Balance Amount|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`GeneralLedgerAccountId`|General Ledger Account ID|reference| |18| | |
|`Id`|General Ledger Accounting Period Summary ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LegalEntityAccountingPeriodId`|Legal Entity Accounting Period ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OpeningBalanceAmount`|Opening Balance Amount|currency| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalCreditAmount`|Total Credit Amount|currency| | |18|2|
|`TotalDebitAmount`|Total Debit Amount|currency| | |18|2|

## GeneralLdgrAcctPrdSummaryHistory

History for tracked fields of GeneralLdgrAcctPrdSummary.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GeneralLdgrAcctPrdSummaryId`|General Ledger Accounting Period Summary ID|reference| |18| | |
|`Id`|General Ledger Accounting Period Summary History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

