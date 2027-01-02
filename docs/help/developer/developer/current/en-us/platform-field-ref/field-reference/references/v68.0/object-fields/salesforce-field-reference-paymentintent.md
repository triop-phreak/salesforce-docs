---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de17c1ba97d97b8bc84c0db2556a9a235c25d31ca8ac98dc1ec3740f48f4f43d
title: PaymentIntent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentintent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentintent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b9ac1a70155b1f556877bff8c20e15ab8be652116bccd7dce4b335b33f1df21
products:
  - Salesforce Platform
---

# PaymentIntent

Represents data temporarily stored during a transaction’s lifecycle that can identify the buyer, the merchant, and the amount the buyer is sending to the merchant. Data such as timestamp and amount returned can also be stored in PaymentIntent. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentIntent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentintent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AmountCapturable`|Amount Capturable|currency| | |18|2|
|`AmountRefundable`|Amount Refundable|currency| | |18|2|
|`AuthorizationReversalAmount`|Authorization Reversal Amount|currency| | |18|2|
|`AuthorizedAmount`|Authorized Amount|currency| | |18|2|
|`BillingAddress`|Billing Address|address| | | | |
|`BillingCity`|Bill To City|string| |40| | |
|`BillingCountry`|Bill To Country|string| |80| | |
|`BillingGeocodeAccuracy`|Bill To Geocode Accuracy|picklist| |40| | |
|`BillingLatitude`|Bill To Latitude|double| | |18|15|
|`BillingLongitude`|Bill To Longitude|double| | |18|15|
|`BillingPostalCode`|Bill To Zip/Postal Code|string| |20| | |
|`BillingState`|Bill To State/Province|string| |80| | |
|`BillingStreet`|Bill To Street|textarea| |255| | |
|`CapturedAmount`|Captured Amount|currency| | |18|2|
|`ContextData`|Context Data|textarea| |131072| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DisputeEvidenceDueDate`|Dispute Evidence Due|datetime| | | | |
|`DisputeFee`|Dispute Fee|currency| | |18|2|
|`DisputeStatus`|Dispute Status|picklist| |255| | |
|`DisputedAmount`|Disputed Amount|currency| | |18|2|
|`EntryMode`|Payment Entry Mode|picklist| |255| | |
|`Guid`|Unique Identifier|string| |255| | |
|`Id`|Payment Intent ID|id| |18| | |
|`IncurrenceStatus`|Incurrence Status|picklist| |255| | |
|`IntentAmount`|Intent Amount|currency| | |18|2|
|`IsCaptureComplete`|Capture Complete|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsEvidenceSubmitted`|Evidence Submitted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MerchantAccountId`|Merchant Account ID|reference| |18| | |
|`PaymentGatewayId`|Payment Gateway ID|reference| |18| | |
|`PaymentGroupId`|Payment Group ID|reference| |18| | |
|`PaymentInitiationSourceId`|Payment Initiation Source ID|reference| |18| | |
|`PaymentIntentNumber`|Payment Intent Number|string| |255| | |
|`PaymentLinkGmvDate`|Payment Link GMV Date|datetime| | | | |
|`PaymentLinkId`|Payment Link ID|reference| |18| | |
|`PaymentMethodDetails`|Payment Method Details|string| |255| | |
|`PaymentMethodId`|Payment Method ID|reference| |18| | |
|`PaymentMethodSubType`|Payment Method Subtype|string| |255| | |
|`PaymentMethodType`|Payment Method Type|picklist| |255| | |
|`ProviderReference`|Provider Reference|string| |255| | |
|`RefundedAmount`|Refunded Amount|currency| | |18|2|
|`ShippingAddress`|Shipping Address|address| | | | |
|`ShippingCity`|Ship To City|string| |40| | |
|`ShippingCountry`|Ship To Country|string| |80| | |
|`ShippingGeocodeAccuracy`|Ship To Geocode Accuracy|picklist| |40| | |
|`ShippingLatitude`|Ship To Latitude|double| | |18|15|
|`ShippingLongitude`|Ship To Longitude|double| | |18|15|
|`ShippingPostalCode`|Ship To Zip/Postal Code|string| |20| | |
|`ShippingState`|Ship To State/Province|string| |80| | |
|`ShippingStreet`|Ship To Street|textarea| |255| | |
|`Status`|Status|picklist| |255| | |
|`SubmittedById`|User ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PaymentIntentHistory

History for tracked fields of PaymentIntent.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Payment Intent History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PaymentIntentId`|Payment Intent ID|reference| |18| | |

