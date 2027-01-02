---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11fc5a8a5a51d22d1b75dd3063b6f9db12a9ba1e43f32a3b4ae9ec6fc91826c6
title: PaymentAuthAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentauthadjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentauthadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd583db70538d103a3c9224ca91b00533fc4303850d71171bfb2ffa247331ccd
products:
  - Salesforce Platform
---

# PaymentAuthAdjustment

Shows information about an adjustment made to an authorized transaction. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentAuthAdjustment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentauthadjustment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`Amount`|Amount|currency| | |18|2|
|`Comments`|Comments|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Date`|Date|datetime| | | | |
|`EffectiveDate`|Effective Date|datetime| | | | |
|`Email`|Audit Email|email| |80| | |
|`GatewayDate`|Gateway Date|datetime| | | | |
|`GatewayRefDetails`|Gateway Reference Details|textarea| |1000| | |
|`GatewayRefNumber`|Gateway Reference Number|string| |255| | |
|`GatewayResultCode`|Gateway Result Code|string| |64| | |
|`GatewayResultCodeDescription`|Gateway Result Code Description|string| |255| | |
|`Id`|Payment Authorization Adjustment ID|id| |18| | |
|`IpAddress`|IP Address|string| |39| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MacAddress`|MAC Address|string| |32| | |
|`PaymentAuthAdjustmentNumber`|Payment Authorization Adjustment Number|string| |255| | |
|`PaymentAuthorizationId`|Payment Authorization ID|reference| |18| | |
|`PaymentIntentId`|Payment Intent ID|reference| |18| | |
|`Phone`|Phone|phone| |40| | |
|`ProcessingMode`|Processing Mode|picklist| |255| | |
|`SfResultCode`|Salesforce Result Code|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Adjustment Type|picklist| |255| | |

