---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0edaacac04371a062f14cbe3be7cb40220e0fe14f3340aaaa9d914f8f368ec90
title: PaymentAdviceInvoiceRecile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentadviceinvoicerecile.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentadviceinvoicerecile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be34a400cdb1f04500ce59da90131bfe1ef19b025fa4707babc5a856cb93ce7e
products:
  - Salesforce Platform
---

# PaymentAdviceInvoiceRecile

Represents an invoice match with a payment advice line, linking a payment advice line to an open invoice. This object is available in API version 68.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PaymentAdviceInvoiceRecile in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppliedAmount`|Applied Amount|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeductionAmount`|Deduction Amount|currency| | |18|2|
|`DeductionCode`|Deduction Code|string| |255| | |
|`Id`|Payment Advice Invoice Reconciliation ID|id| |18| | |
|`InvoiceId`|Invoice ID|reference| |18| | |
|`InvoiceNumber`|Invoice Number|string| |255| | |
|`InvoiceTotalAmount`|Invoice Total Amount|currency| | |18|2|
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MatchMethodType`|Match Method|picklist| |255| | |
|`MatchType`|Match Type|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PaymentAdvice`|Payment Advice|string| |255| | |
|`PaymentAdviceInvoiceRecileNumber`|Name|string| |255| | |
|`PaymentAdviceReconciliationId`|Payment Advice Reconciliation ID|reference| |18| | |
|`ReviewStatus`|Review Status|picklist| |255| | |
|`ReviewedById`|User ID|reference| |18| | |
|`ReviewedDateTime`|Reviewed Date|datetime| | | | |
|`SourceSystemName`|Source System Name|string| |255| | |
|`SourceSystemRecordIdentifier`|Source System Record Identifier|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnmatchedReasonText`|Unmatched Reason|picklist| |255| | |

## PaymentAdviceInvoiceRecileHistory

History for tracked fields of PaymentAdviceInvoiceRecile.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Payment Advice Invoice Reconciliation History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PaymentAdviceInvoiceRecileId`|Payment Advice Invoice Reconciliation ID|reference| |18| | |

## PaymentAdviceInvoiceRecileShare

Sharing for PaymentAdviceInvoiceRecile.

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

