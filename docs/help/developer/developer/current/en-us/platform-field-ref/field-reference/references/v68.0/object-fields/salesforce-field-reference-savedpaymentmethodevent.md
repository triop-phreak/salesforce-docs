---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c52188c442b7340e09d93a3740f2c53d0360253f6a5a9902c7ea4298039b4b51
title: SavedPaymentMethodEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-savedpaymentmethodevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-savedpaymentmethodevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf81c04dd208dc9a80df97ef8649d33bc174b2d353c59a896058b65350822fa0
products:
  - Salesforce Platform
---

# SavedPaymentMethodEvent

Represents a saved payment method platform event. Subscribe to these events so you can listen and respond to them when they’re published. For example, create a Salesforce Flow that is triggered when one of these events is published. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SavedPaymentMethodEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_savedpaymentmethodevent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChangeType`|Saved Payment Method Event Change Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`ReplayId`|Replay Id|string| |1000| | |
|`SavedPaymentMethodId`|Saved Payment Method ID|reference| |18| | |

