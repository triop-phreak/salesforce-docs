---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43f9b97b3fc6e5ce8ffb054bf9afb8fc55f40d3b12d5c927b2a272bbc4a6b742
title: GeneralLedgerAcctAsgntRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-generalledgeracctasgntrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-generalledgeracctasgntrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dadc6fc56348deb76bbc6bcb4007fdacd92d3a6d9590b6de79c8438b02555a44
products:
  - Salesforce Platform
---

# GeneralLedgerAcctAsgntRule

Represents information about the rule based on which general ledger accounts are assigned to transaction journals that are created for billing transactions. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see GeneralLedgerAcctAsgntRule in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditGeneralLedgerAccountId`|General Ledger Account ID|reference| |18| | |
|`DebitGeneralLedgerAccountId`|General Ledger Account ID|reference| |18| | |
|`FilterCriteria`|Filter Criteria|picklist| |255| | |
|`FilterLogic`|Filter Logic|string| |255| | |
|`Id`|General Ledger Account Assignment Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Priority`|Priority|int|9| | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TransactionAmountField`|Transaction Amount Field|string| |40| | |
|`TransactionType`|Transaction Type|picklist| |255| | |

## GeneralLedgerAcctAsgntRuleHistory

History for tracked fields of GeneralLedgerAcctAsgntRule.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GeneralLedgerAcctAsgntRuleId`|General Ledger Account Assignment Rule ID|reference| |18| | |
|`Id`|General Ledger Account Assignment Rule History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## GeneralLedgerAcctAsgntRuleShare

Sharing for GeneralLedgerAcctAsgntRule.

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

