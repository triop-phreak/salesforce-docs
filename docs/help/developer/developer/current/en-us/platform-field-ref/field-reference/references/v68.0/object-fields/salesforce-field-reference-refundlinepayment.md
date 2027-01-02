---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 688915d288376b36200bad1fe997ddda5b2645b9c1b8fea7f63ecd6c11b62b9e
title: RefundLinePayment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-refundlinepayment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-refundlinepayment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b4fee782207f726ecc7f55e8214ab1904f4a45342b356d6bd202ab2c3970fd1
products:
  - Salesforce Platform
---

# RefundLinePayment

A refund line that has been applied to a payment. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [RefundLinePayment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_refundlinepayment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Amount`|Amount|currency| | |18|2|
|`AppliedDate`|Applied Date|datetime| | | | |
|`AssociatedAccountId`|Account ID|reference| |18| | |
|`AssociatedRefundLinePaymentId`|Refund Line Payment ID|reference| |18| | |
|`Comments`|Comments|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Date`|Date|datetime| | | | |
|`EffectiveDate`|Effective Date|datetime| | | | |
|`EffectiveImpactAmount`|Effective Impact Amount|currency| | |18|2|
|`HasBeenUnapplied`|Has Been Unapplied|picklist| |255| | |
|`Id`|Refund Line Payment ID|id| |18| | |
|`ImpactAmount`|Impact Amount|currency| | |18|2|
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LegalEntityAccountingPeriodId`|Legal Entity Accounting Period ID|reference| |18| | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`PaymentBalance`|Payment Balance|currency| | |18|2|
|`PaymentId`|Payment ID|reference| |18| | |
|`RefundBalance`|Refund Balance|currency| | |18|2|
|`RefundId`|Refund ID|reference| |18| | |
|`RefundLinePaymentNumber`|Refund Line Payment Number|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |
|`UnappliedDate`|Unapplied Date|datetime| | | | |

## RefundLinePaymentHistory

History for tracked fields of RefundLinePayment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Refund Line Payment History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`RefundLinePaymentId`|Refund Line Payment ID|reference| |18| | |

