---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b006a07eb83e71af3177d1fd6269a753e849c02beeb6b97c539b89a73c7c87a
title: PaymentIntentEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentintentevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentintentevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8db8388f4a0e104dfeb59fba38243c7b0237117a26653ea2da3db48d483a893c
products:
  - Salesforce Platform
---

# PaymentIntentEvent

Represents a payment intent platform event. Subscribe to these events so you can listen and respond to them when they’re published. For example, create a Salesforce Flow that is triggered when one of these events is published. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentIntentEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentintentevent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChangeType`|Payment Intent Event Change Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`PaymentInitiationSourceApplication`|Application|picklist| |255| | |
|`PaymentInitiationSourceChannel`|Channel|string| |255| | |
|`PaymentInitiationSourceId`|Payment Initiation Source ID|reference| |18| | |
|`PaymentInitiationSourceProcess`|Process|string| |255| | |
|`PaymentIntentGuid`|Guid|string| |255| | |
|`PaymentIntentId`|Payment Intent ID|reference| |18| | |
|`PaymentLinkId`|Payment Link ID|reference| |18| | |
|`ReplayId`|Replay Id|string| |1000| | |

