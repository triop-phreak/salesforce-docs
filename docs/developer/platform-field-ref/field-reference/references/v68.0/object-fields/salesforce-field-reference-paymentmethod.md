---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b7ef0be7f6c2308cdcdc25354845ef2f50a1374bc29b447a3754838e55d200d
title: PaymentMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentmethod.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd1b509445e077324f9f836fb859d43932637ebcc3c4160a953b4333deb63d0e
products:
  - Salesforce Platform
---

# PaymentMethod

Represents the method that a buyer uses to compensate the seller of a good or service. Common payment methods include cash, checks, credit or debit cards, money orders, bank transfers, and online payment services. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentMethod](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentmethod.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`Comments`|Comments|textarea| |32000| | |
|`CompanyName`|Company Name|string| |255| | |
|`CreatedById`|User ID|reference| |18| | |
|`CreatedDate`|\_\_MISSING LABEL\_\_ PropertyFile - val CreatedDate not found in section udd_PaymentMethod|datetime| | | | |
|`Id`|Payment Method ID|id| |18| | |
|`ImplementorType`|Implementor Type|string| |255| | |
|`IsAutoPayEnabled`|Auto Pay|boolean| | | | |
|`IsDeleted`|\_\_MISSING LABEL\_\_ PropertyFile - val IsDeleted not found in section udd_PaymentMethod|boolean| | | | |
|`LastModifiedById`|User ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Payment Method Name|string| |255| | |
|`NickName`|Nickname|string| |255| | |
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
|`SavedPaymentMethodId`|Saved Payment Method ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|\_\_MISSING LABEL\_\_ PropertyFile - val SystemModstamp not found in section udd_PaymentMethod|datetime| | | | |

