---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1e51befa374a2692d3df547a219b440ef84bee7675bdf3223aa84a8ea4158e3
title: MerchAccPaymentMethodType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-merchaccpaymentmethodtype.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-merchaccpaymentmethodtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 005cf1fc0ccdd64da34de31f482b1ac7be3518a764d49b43f4deaae244ecdda3
products:
  - Salesforce Platform
---

# MerchAccPaymentMethodType

Refers to a payment method that is in a payment method set, which is defined by the MerchAccPaymentMethodSet object. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MerchAccPaymentMethodType](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_merchaccpaymentmethodtype.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Merchant Account Payment Method Type ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PaymentInstrumentType`|Payment Instrument Type|picklist| |255| | |
|`PaymentMethodSetId`|Merchant Account Payment Method Set ID|reference| |18| | |
|`PaymentMethodSetTypeNumber`|Merchant Account Payment Method Type Name|string| |255| | |
|`SortOrder`|Sort Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## MerchAccPaymentMethodTypeHistory

History for tracked fields of MerchAccPaymentMethodType.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Merchant Account Payment Method Type History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MerchAccPaymentMethodTypeId`|Merchant Account Payment Method Type ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

