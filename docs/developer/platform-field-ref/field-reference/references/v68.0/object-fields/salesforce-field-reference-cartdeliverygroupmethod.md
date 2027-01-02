---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abdfd733e831f8c560c85835c3febb97fc8f0f56784eb7b327dc098261c5ebc2
title: CartDeliveryGroupMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-cartdeliverygroupmethod.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-cartdeliverygroupmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c39e462b49ae2fad06283c3cc67e4a6434c72cb7ecce833f1d468848f8024d8f
products:
  - Salesforce Platform
---

# CartDeliveryGroupMethod

Represents the selected delivery method for a cart delivery group used in Lightning B2B Commerce checkout. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CartDeliveryGroupMethod](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_cartdeliverygroupmethod.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustedShippingFee`|Adjusted Shipping Fee|currency| | |18|2|
|`Carrier`|Carrier|picklist| |40| | |
|`CartCheckoutSessionId`|Cart Checkout Session ID|reference| |18| | |
|`CartDeliveryGroupId`|Cart Delivery Group ID|reference| |18| | |
|`ClassOfService`|Class Of Service|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DeliveryMethodId`|Order Delivery Method ID|reference| |18| | |
|`ExternalProvider`|External Provider|string| |255| | |
|`Id`|Cart Delivery Group Method ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ProcessTime`|Order Processing Time|int|9| | | |
|`ProcessTimeUnit`|Unit of Order Processing Time|picklist| |255| | |
|`ProductId`|Product ID|reference| |18| | |
|`ReferenceNumber`|Reference Number|string| |255| | |
|`ShippingFee`|Shipping Fee|currency| | |18|0|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAdjustmentAmount`|Total Adjustment Amount|currency| | |18|0|
|`TransitTimeMax`|Maximum Transit Time|int|9| | | |
|`TransitTimeMin`|Minimum Transit Time|int|9| | | |
|`TransitTimeUnit`|Unit of Transit Time|picklist| |255| | |
|`WebCartId`|Cart ID|reference| |18| | |

