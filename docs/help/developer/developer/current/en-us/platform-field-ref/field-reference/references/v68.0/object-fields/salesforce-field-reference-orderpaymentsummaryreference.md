---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1183d1896c56d731e44f5c5880a8e05b0f321d7970ed9b3f12c3779fbbf7646a
title: OrderPaymentSummaryReference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orderpaymentsummaryreference.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orderpaymentsummaryreference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d739103e082b798ff097cc832ce4c8ebed03ae13b0031a2e040bf92eb5a868d
products:
  - Salesforce Platform
---

# OrderPaymentSummaryReference

OrderPaymentSummaryReference is a junction object that allows an order payment summary to be shared with another order summary. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrderPaymentSummaryReference](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderpaymentsummaryreference.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthorizationAmount`|Authorized|currency| | |18|2|
|`CapturedAmount`|Captured|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Order Payment Summary Reference ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Method`|Method|string| |255| | |
|`OrderPaymentSummaryId`|Order Payment Summary ID|reference| |18| | |
|`OrderSummaryId`|Order Summary ID|reference| |18| | |
|`RefundedAmount`|Refunded|currency| | |18|2|
|`ReservedBalanceAmount`|Reserved Balance|currency| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

