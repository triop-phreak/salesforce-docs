---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b99b6c98dbc0a9cb0cc041a2ea66d25ea349a61a386eb9b0760a185da593f9d
title: GenAiPlannerDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-genaiplannerdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-genaiplannerdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ac3d8200e424f7d9cadbb869e28a2cd31132104612a1702dc369946304f2bd3
products:
  - Salesforce Platform
---

# GenAiPlannerDefinition

Represents an agent planner service that uses a large language model (LLM) and a reasoning strategy to decompose a given task into smaller subtasks, identify the most suitable actions for each subtask, and invoke them. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [GenAiPlannerDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_genaiplannerdefinition.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AgentGraph`|Agent Graph|textarea| |131072| | |
|`Capabilities`|Capabilities|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`DeveloperName`|Generative AI Planner Definition Name|string| |80| | |
|`Id`|Generative AI Planner Definition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LinkedBotVersionId`|Bot Version ID|reference| |18| | |
|`MasterLabel`|Generative AI Planner Definition Master Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`PlannerType`|Planner Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

