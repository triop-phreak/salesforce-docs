---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2a039da381ed0bd7c8cbbab7ccb8671385da83b494583c568c835e5b45c718c
title: DigitalWallet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-digitalwallet.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-digitalwallet.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18aed8f3a32711cc0be5792fce2425292142c06aca7e7c84e64ce22b232c8bc2
products:
  - Salesforce Platform
---

# DigitalWallet

Represents a customer’s digital wallet service. Salesforce Payments can use a digital wallet as a payment source when processing payments through a payment gateway. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DigitalWallet](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_digitalwallet.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AuditEmail`|Audit Email|email| |80| | |
|`BillingName`|Billing Name|string| |255| | |
|`Comments`|Comments|textarea| |1000| | |
|`CompanyName`|Company Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Customer`|Customer ID|string| |255| | |
|`DigitalWalletNumber`|Digital Wallet Number|string| |255| | |
|`Email`|Registered Email|email| |80| | |
|`ExtendedPaymentMethodType`|Extended Payment Method Type|string| |255| | |
|`GatewayToken`|Gateway Token|string| |255| | |
|`GatewayTokenDetails`|Gateway Token Details|textarea| |1000| | |
|`GatewayTokenEncrypted`|Gateway Token Encrypted|encryptedstring| |1000| | |
|`Id`|Digital Wallet ID|id| |18| | |
|`IpAddress`|IP Address|string| |39| | |
|`IsAutoPayEnabled`|Auto Pay|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MacAddress`|MAC Address|string| |32| | |
|`NickName`|Nickname|string| |255| | |
|`PaymentGatewayId`|Payment Gateway ID|reference| |18| | |
|`PaymentMethodAddress`|Payment Method Address|address| | | | |
|`PaymentMethodCity`|City|string| |40| | |
|`PaymentMethodCountry`|Country|string| |80| | |
|`PaymentMethodDetails`|Payment Method Details|string| |255| | |
|`PaymentMethodGeocodeAccuracy`|Geo Code Accuracy|picklist| |40| | |
|`PaymentMethodLatitude`|Latitude|double| | |18|15|
|`PaymentMethodLongitude`|Longitude|double| | |18|15|
|`PaymentMethodPostalCode`|Postal Code|string| |20| | |
|`PaymentMethodState`|State|string| |80| | |
|`PaymentMethodStreet`|Street|textarea| |255| | |
|`PaymentMethodSubType`|Payment Method Sub Type|string| |255| | |
|`PaymentMethodType`|Payment Method Type|picklist| |255| | |
|`Phone`|Phone|phone| |40| | |
|`ProcessingMode`|Processing Mode|picklist| |255| | |
|`SavedPaymentMethodId`|Saved Payment Method ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|string| |40| | |

