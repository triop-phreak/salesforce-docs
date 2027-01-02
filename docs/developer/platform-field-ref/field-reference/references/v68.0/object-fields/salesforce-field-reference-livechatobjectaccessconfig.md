---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7219a2108898aebc8313ef2be3c3ff9696a9033554c74394833a55e37fdc4c69
title: LiveChatObjectAccessConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-livechatobjectaccessconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-livechatobjectaccessconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1afc9dc1c6e673c439929ff3e03993d12d50483b15d892ba549da27e66f07ecc
products:
  - Salesforce Platform
---

# LiveChatObjectAccessConfig

Represents the action you can perform on a specified object by the Chat API. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LiveChatObjectAccessConfig](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_livechatobjectaccessconfig.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessType`|Action|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Live Chat Object Access Configuration ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Live Chat Object Access Definition ID|reference| |18| | |
|`SobjectType`|Custom Object Definition ID|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

