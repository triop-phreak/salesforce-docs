---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: daa390ee9ec62abf1051fd8d29c92f1f8ccb879b9455c1a7eb9a82a7e1587b1b
title: BotDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-botdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-botdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84ca1c9db6034063259915768a56ca8ace0baa113390706c3b4f3187ca3cd06b
products:
  - Salesforce Platform
---

# BotDefinition

Represents a top level object for Einstein Bots or Agentforce Agents. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [BotDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_botdefinition.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AgentTemplate`|Template|string| |255| | |
|`AgentType`|Type of Agent|picklist| |255| | |
|`BotSource`|Type of Bot Source|picklist| |255| | |
|`BotUserId`|User ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Bot ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Bot Definition Name|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

