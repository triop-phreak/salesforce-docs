---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26eaf8602be9fafd1a98678a667a3bc2895f896c8b26e67fb68c5818c9c7c1e0
title: PaymentAdviceReconciliation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentadvicereconciliation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentadvicereconciliation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1525f2e224bb7748865042dc666a324173708e74e3ce68b503b22cb84e81b01a
products:
  - Salesforce Platform
---

# PaymentAdviceReconciliation

Represents the reconciliation of a payment advice with a bank transaction and a resolved account, including match confidence and the reviewer’s decision. This object is available in API version 68.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PaymentAdviceReconciliation in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AccountName`|Account Name|string| |255| | |
|`AmountVariancePercent`|Amount Variance Percent|double| | |18|4|
|`BatchRunReference`|Batch Run Reference|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DateVarianceDaysCount`|Date Variance Days|int|9| | | |
|`Id`|Payment Advice Reconciliation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MatchMethodType`|Match Method|picklist| |255| | |
|`MatchType`|Match Type|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PaymentAdvice`|Payment Advice|string| |255| | |
|`PaymentAdviceAccountScoreNbr`|Payment Advice Account Score|double| | |18|4|
|`PaymentAdvicePayerName`|Payment Advice Payer Name|string| |255| | |
|`PaymentAdvicePaymentDate`|Payment Advice Payment Date|date| | | | |
|`PaymentAdviceReconciliationNumber`|Name|string| |255| | |
|`PaymentAdviceReferenceNumber`|Payment Advice Reference Number|string| |255| | |
|`PaymentAdviceTotalAmount`|Payment Advice Total Amount|currency| | |18|2|
|`PaymentProof`|Payment Proof|string| |255| | |
|`ProofAccountScoreNumber`|Proof Account Score|double| | |18|4|
|`ProofAmount`|Proof Amount|currency| | |18|2|
|`ProofPayerName`|Proof Payer Name|string| |255| | |
|`ProofPaymentDate`|Proof Payment Date|date| | | | |
|`ProofTransactionReferenceNbr`|Proof Transaction Reference Number|string| |255| | |
|`RejectionReasonText`|Rejection Reason|picklist| |255| | |
|`ResolutionNotesText`|Resolution Notes|textarea| |255| | |
|`ReviewStatus`|Review Status|picklist| |255| | |
|`ReviewedById`|User ID|reference| |18| | |
|`ReviewedDateTime`|Reviewed Date|datetime| | | | |
|`SourceSystemName`|Source System Name|string| |255| | |
|`SourceSystemRecordIdentifier`|Source System Record Identifier|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PaymentAdviceReconciliationHistory

History for tracked fields of PaymentAdviceReconciliation.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Payment Advice Reconciliation History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PaymentAdviceReconciliationId`|Payment Advice Reconciliation ID|reference| |18| | |

## PaymentAdviceReconciliationShare

Sharing for PaymentAdviceReconciliation.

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

