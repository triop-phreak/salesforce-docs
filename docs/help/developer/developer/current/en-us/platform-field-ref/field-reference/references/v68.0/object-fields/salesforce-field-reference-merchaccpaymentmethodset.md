---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2a432830080986a0fc331cc76151b378b3b14fbd19678cd07dbba0a7e27a555
title: MerchAccPaymentMethodSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-merchaccpaymentmethodset.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-merchaccpaymentmethodset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 133a628749cc29a6afc64c1875774fadb464d6a1c91f3c9d3bbe43f6e1122f4d
products:
  - Salesforce Platform
---

# MerchAccPaymentMethodSet

Defines an ordered list of payment methods that are available to a merchant's cudstomer during checkout. You can configure multiple payment method sets, each designated for a specific locale, payment region, or sale channel. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MerchAccPaymentMethodSet](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_merchaccpaymentmethodset.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DeveloperName`|Payment Method Set Key|string| |80| | |
|`Id`|Merchant Account Payment Method Set ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MerchantAccountId`|Merchant Account ID|reference| |18| | |
|`PaymentMethodSetNumber`|Payment Method Set Number|string| |255| | |
|`PaymentMethodSummary`|Payment Methods|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## MerchAccPaymentMethodSetHistory

History for tracked fields of MerchAccPaymentMethodSet.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Merchant Account Payment Method Set History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MerchAccPaymentMethodSetId`|Merchant Account Payment Method Set ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

