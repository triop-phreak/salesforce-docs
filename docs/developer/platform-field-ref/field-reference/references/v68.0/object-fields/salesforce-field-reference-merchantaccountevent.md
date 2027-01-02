---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f272e0af9a1cfb89d1d8924460690204331f46d0f73d48a1f84d54f7ab76f05
title: MerchantAccountEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-merchantaccountevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-merchantaccountevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 881b3d47bc4b26ef975cfd3b25b5c7ded5f736a4bb262de0e0b9ebffb9e21d0a
products:
  - Salesforce Platform
---

# MerchantAccountEvent

Represents a merchant account platform event. Subscribe to these events so you can listen and respond to them when they’re published. For example, create a Salesforce Flow that is triggered when one of these events is published. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MerchantAccountEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_merchantaccountevent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChangeType`|Merchant Account Event Change Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`MerchantAccountId`|Merchant Account ID|reference| |18| | |
|`ReplayId`|Replay Id|string| |1000| | |

