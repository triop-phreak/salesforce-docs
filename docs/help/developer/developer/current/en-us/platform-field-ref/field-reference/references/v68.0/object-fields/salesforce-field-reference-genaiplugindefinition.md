---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60522d97073bd74e8f939920f744e50204df03dc21faf9a3e606b99f46c4b42a
title: GenAiPluginDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-genaiplugindefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-genaiplugindefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5cfcf719c2a9808149337893b74f56116d95248c864cc03c20cc594e1624584
products:
  - Salesforce Platform
---

# GenAiPluginDefinition

Represents an agent topic, which is a category of actions related to a particular job to be done by AI agents. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [GenAiPluginDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_genaiplugindefinition.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CanEscalate`|Can Escalate|boolean| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |2000| | |
|`DeveloperName`|Generative AI Plugin Definition Name|string| |80| | |
|`Id`|Generative AI Plugin Definition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsLocal`|Is Local|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LocalDeveloperName`|LocalDeveloperName|string| |255| | |
|`MasterLabel`|Generative AI Plugin Definition Master Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`ParentId`|Parent ID|reference| |18| | |
|`PlannerId`|Generative AI Planner Definition ID|reference| |18| | |
|`PluginType`|Plugin Type|picklist| |255| | |
|`Scope`|Scope|textarea| |131072| | |
|`Source`|Generative AI Plugin Definition ID|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

