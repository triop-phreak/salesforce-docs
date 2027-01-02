---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b2dd809b0eac1b6e428f7eb9b62bf65c3cdc4aebbae90930895f0c95b4723c6
title: StandardShippingRate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-standardshippingrate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-standardshippingrate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9857ea86b8fb7f5bfce4e454896fc138008d3c9269a97ca2261e0f3531c6259
products:
  - Salesforce Platform
---

# StandardShippingRate

Standard shipping rate for a store. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [StandardShippingRate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_standardshippingrate.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConditionFactor`|Condition Factor|picklist| |255| | |
|`ConditionRangeMax`|Condition Range Max|double| | |18|0|
|`ConditionRangeMin`|Condition Range Min|double| | |18|0|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Standard Shipping Rate ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Standard Shipping Rate Name|string| |255| | |
|`Price`|Price|currency| | |18|0|
|`ShippingCarrierMethodId`|Shipping Carrier Method ID|reference| |18| | |
|`ShippingZoneId`|Shipping Rate Area ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TransitTimeMax`|Maximum Transit Time|int|9| | | |
|`TransitTimeMin`|Minimum Transit Time|int|9| | | |
|`TransitTimeUnit`|Unit of Transit Time|picklist| |255| | |
|`WeightUnit`|Unit of Weight|picklist| |255| | |

