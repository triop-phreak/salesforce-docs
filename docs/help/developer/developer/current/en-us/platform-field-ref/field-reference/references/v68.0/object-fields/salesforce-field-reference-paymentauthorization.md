---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5c3c96480b7df50015b762bbfd786e7bd617ee1e6e46d791ebfde2c40e3f22d
title: PaymentAuthorization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentauthorization.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentauthorization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c187e4c225cc24fdaf8fa2a63c99e25379667b7a25ec7d9ab95532397a09617
products:
  - Salesforce Platform
---

# PaymentAuthorization

Represents a single payment authorization event where users can capture or reverse a payment against a reserve of funds. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentAuthorization](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentauthorization.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`Amount`|Amount|currency| | |18|2|
|`Balance`|Balance|currency| | |18|2|
|`Comments`|Comments|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Date`|Date|datetime| | | | |
|`EffectiveDate`|Effective Date|datetime| | | | |
|`Email`|Audit Email|email| |80| | |
|`ExpirationDate`|Expiration Date|datetime| | | | |
|`GatewayAuthCode`|Gateway Auth Code|string| |64| | |
|`GatewayDate`|Gateway Date|datetime| | | | |
|`GatewayRefDetails`|Gateway Reference Details|textarea| |1000| | |
|`GatewayRefNumber`|Gateway Reference Number|string| |255| | |
|`GatewayResultCode`|Gateway Result Code|string| |64| | |
|`GatewayResultCodeDescription`|Gateway Result Code Description|string| |255| | |
|`Id`|Payment Authorization ID|id| |18| | |
|`IpAddress`|IP Address|string| |39| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MacAddress`|MAC Address|string| |32| | |
|`OrderPaymentSummaryId`|Order Payment Summary ID|reference| |18| | |
|`PaymentAuthorizationNumber`|Payment Authorization Number|string| |255| | |
|`PaymentGatewayId`|Payment Gateway ID|reference| |18| | |
|`PaymentGroupId`|Payment Group ID|reference| |18| | |
|`PaymentIntentGuid`|Payment Intent Guid|string| |255| | |
|`PaymentIntentId`|Payment Intent ID|reference| |18| | |
|`PaymentMethodId`|Payment Method ID|reference| |18| | |
|`Phone`|Phone|phone| |40| | |
|`ProcessingMode`|Processing Mode|picklist| |255| | |
|`SfResultCode`|Salesforce Result Code|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAuthReversalAmount`|Total Payment Auth Reversal Amount|currency| | |18|2|
|`TotalPaymentCaptureAmount`|Total Payment Capture Amount|currency| | |18|2|

