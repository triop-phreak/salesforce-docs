---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 039874a1ac280e36816f6e9da0e2e2b94b929a92421331c2818daca95aa6ec1a
title: SavedPaymentMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-savedpaymentmethod.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-savedpaymentmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1de2eccf3fbb1aee48fb814766a0675ad729d6305e9dc6576e021aabb7c2361d
products:
  - Salesforce Platform
---

# SavedPaymentMethod

Represents a payment method saved by an authenticated customer. This object is available in API version 58.0 and later

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SavedPaymentMethod](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_savedpaymentmethod.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountHolderEmail`|Account Holder Email|string| |255| | |
|`AccountHolderName`|Account Holder Name|string| |255| | |
|`AsyncGatewayRefNumber`|Async Gateway Reference Number|string| |255| | |
|`BankAccountHolderType`|Account Ownership Type|picklist| |255| | |
|`BankAccountType`|Bank Account Type|string| |25| | |
|`BankCode`|Bank Code|string| |255| | |
|`BankName`|Bank Name|string| |255| | |
|`BillingAddress`|Billing Address|address| | | | |
|`BillingCity`|Bill To City|string| |40| | |
|`BillingCountry`|Bill To Country|string| |80| | |
|`BillingGeocodeAccuracy`|Bill To Geocode Accuracy|picklist| |40| | |
|`BillingLatitude`|Bill To Latitude|double| | |18|15|
|`BillingLongitude`|Bill To Longitude|double| | |18|15|
|`BillingPostalCode`|Bill To Zip/Postal Code|string| |20| | |
|`BillingState`|Bill To State/Province|string| |80| | |
|`BillingStreet`|Bill To Street|textarea| |255| | |
|`Checksum`|Checksum|string| |63| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExpiryMonth`|Expiration Month|int|9| | | |
|`ExpiryYear`|Expiration Year|int|9| | | |
|`ExtendedPaymentMethodType`|Extended Payment Method Type|string| |255| | |
|`GatewayReference`|Gateway Reference|string| |255| | |
|`GatewayToken`|Gateway Token|encryptedstring| |175| | |
|`Id`|Saved Payment Method ID|id| |18| | |
|`IsDefault`|Default|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsMerchantCreated`|Saved By Merchant|boolean| | | | |
|`IsSharedWithinSameAccount`|Shared within same Account|boolean| | | | |
|`Issuer`|Issuer|string| |255| | |
|`Last4`|Last 4 Characters|string| |4| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MerchantAccountId`|Merchant Account ID|reference| |18| | |
|`Name`|Saved Payment Method Name|string| |255| | |
|`Network`|Network|string| |255| | |
|`NickName`|Saved Payment Method Nick Name|string| |255| | |
|`PaymentGatewayId`|Payment Gateway ID|reference| |18| | |
|`PaymentMethodSubType`|Payment Method Sub Type|string| |255| | |
|`ProcessingMode`|Processing Mode|picklist| |255| | |
|`ReferenceOwnerId`|Reference Owner ID|reference| |18| | |
|`StandardEntryClassCode`|Standard Entry Class Code (ACH)|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |
|`UsageType`|Usage Type|picklist| |255| | |

