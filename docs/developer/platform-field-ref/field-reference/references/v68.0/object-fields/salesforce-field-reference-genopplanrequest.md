---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39117e97d060cdfe3145f873c774df844e7526aa20496897ef687e56bb8285b1
title: GenOpPlanRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-genopplanrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-genopplanrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e9e993482f49c5eca864465a10c7571d76ac26d64a0d96e678015b6ddbbbe17
products:
  - Salesforce Platform
---

# GenOpPlanRequest

Represents a request to generate a service plan. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [GenOpPlanRequest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_genopplanrequest.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AgentId`|Bot ID|reference| |18| | |
|`CopilotId`|Copilot ID|reference| |18| | |
|`CopilotName`|Copilot Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorCode`|Error Code|picklist| |255| | |
|`ErrorMessage`|Error Message|string| |255| | |
|`Id`|Generated Operation Plan Request ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Language|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LlmModelName`|LLM Model Name|string| |80| | |
|`LlmProviderName`|LLM Provider Name|string| |80| | |
|`Name`|Generated Operation Plan Request|string| |255| | |
|`ParentId`|Parent ID|reference| |18| | |
|`PromptTemplateDevName`|Prompt Template Developer Name|string| |80| | |
|`PromptTemplateVersionNo`|Prompt Template Version Number|int|9| | | |
|`Reason`|Reason|picklist| |255| | |
|`RequestSource`|Plan Request Ingress|picklist| |255| | |
|`RequestType`|Request Type|picklist| |255| | |
|`Status`|Plan Generation Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Utterance`|Utterance|textarea| |32000| | |

