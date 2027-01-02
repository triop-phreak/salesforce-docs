---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a9927d4c58ee9a52f0f49b8e899b018d2790bc709992367698d0d0a36d1de3c
title: Payment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-payment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-payment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8656f8ad3f0f9a5c114cc5fb7ba6c859397d7297217c1e8c0385480b9f60e312
products:
  - Salesforce Platform
---

# Payment

Represents a single event when a shopper makes a payment. For credit cards, this event is a payment capture or payment sale, but it doesn't appear on the shopper's credit card statement. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Payment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_payment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`Amount`|Amount|currency| | |18|2|
|`Balance`|Balance|currency| | |18|2|
|`CancellationDate`|Cancellation Date|datetime| | | | |
|`CancellationEffectiveDate`|Cancellation Effective Date|datetime| | | | |
|`CancellationGatewayDate`|Cancellation Gateway Date|datetime| | | | |
|`CancellationGatewayRefNumber`|Cancellation Gateway Reference Number|string| |255| | |
|`CancellationGatewayResultCode`|Cancellation Gateway Result Code|string| |64| | |
|`CancellationSfResultCode`|Cancellation Salesforce Result Code|string| |64| | |
|`ClientContext`|Client Context|textarea| |2000| | |
|`Comments`|Comments|textarea| |1000| | |
|`CorporateCurrencyCnvAmount`|Corporate Currency Converted Amount|double| | |18|6|
|`CorporateCurrencyCvsnDate`|Corporate Currency Conversion Date|date| | | | |
|`CorporateCurrencyCvsnRate`|Corporate Currency Conversion Rate|double| | |18|10|
|`CorporateCurrencyIsoCode`|Corporate Currency ISO Code|string| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Date`|Date|datetime| | | | |
|`EffectiveDate`|Effective Date|datetime| | | | |
|`Email`|Audit Email|email| |80| | |
|`FunctionalCurrencyCnvAmount`|Functional Currency Converted Amount|double| | |18|6|
|`FunctionalCurrencyCvsnDate`|Functional Currency Conversion Date|date| | | | |
|`FunctionalCurrencyCvsnRate`|Functional Currency Conversion Rate|double| | |18|10|
|`FunctionalCurrencyIsoCode`|Functional Currency ISO Code|string| |40| | |
|`GatewayDate`|Gateway Date|datetime| | | | |
|`GatewayRefDetails`|Gateway Reference Details|textarea| |1000| | |
|`GatewayRefNumber`|Gateway Reference Number|string| |255| | |
|`GatewayResultCode`|Gateway Result Code|string| |64| | |
|`GatewayResultCodeDescription`|Gateway Result Code Description|string| |255| | |
|`Id`|Payment ID|id| |18| | |
|`ImpactAmount`|Impact Amount|currency| | |18|2|
|`IpAddress`|IP Address|string| |39| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LegalEntityAccountingPeriodId`|Legal Entity Accounting Period ID|reference| |18| | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`MacAddress`|MAC Address|string| |32| | |
|`NetApplied`|Net Applied|currency| | |18|2|
|`NetPaymentCreditApplied`|Net Payment Credit Applied|currency| | |18|2|
|`NetRefundApplied`|Net Refund Applied|currency| | |18|2|
|`OrderPaymentSummaryId`|Order Payment Summary ID|reference| |18| | |
|`PaymentAuthorizationId`|Payment Authorization ID|reference| |18| | |
|`PaymentGatewayId`|Payment Gateway ID|reference| |18| | |
|`PaymentGroupId`|Payment Group ID|reference| |18| | |
|`PaymentInitiationSourceId`|Payment Initiation Source ID|reference| |18| | |
|`PaymentIntentGuid`|Payment Intent Guid|string| |255| | |
|`PaymentIntentId`|Payment Intent ID|reference| |18| | |
|`PaymentMethodId`|Payment Method ID|reference| |18| | |
|`PaymentNumber`|Payment Number|string| |255| | |
|`Phone`|Phone|phone| |40| | |
|`ProcessingMode`|Processing Mode|picklist| |255| | |
|`SfResultCode`|Salesforce Result Code|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalApplied`|Total Applied|currency| | |18|2|
|`TotalPaymentCreditApplied`|Total Payment Credit Applied|currency| | |18|2|
|`TotalPaymentCreditUnapplied`|Total Payment Credit Unapplied|currency| | |18|2|
|`TotalRefundApplied`|Total Refund Applied|currency| | |18|2|
|`TotalRefundUnapplied`|Total Refund Unapplied|currency| | |18|2|
|`TotalUnapplied`|Total Unapplied|currency| | |18|2|
|`Type`|Type|picklist| |255| | |

## PaymentFeed

Feed tracking for Payment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

