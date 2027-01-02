---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4464541becedf828524bf0c294eeff8dacac00ba3645ff5d1a51f464f89962cf
title: PaymentLinkEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentlinkevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentlinkevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95d82240eb0e10fc2dab0755ea372ed76b9fcc35ac1b7d8266749c5e523a11e6
products:
  - Salesforce Platform
---

# PaymentLinkEvent

Represents a payment link platform event. Subscribe to these events so you can listen and respond to them when they’re published. For example, create a Salesforce Flow that is triggered when one of these events is published. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentLinkEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentlinkevent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChangeType`|Payment Link Event Change Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`PaymentLinkId`|Payment Link ID|reference| |18| | |
|`ReplayId`|Replay Id|string| |1000| | |

