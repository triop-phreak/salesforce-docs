---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96517d5602a5c91c9d58e71d35ea823bf263c4b77a8d4e09ab47d2fe30e37aa7
title: ProcessNode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-processnode.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-processnode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed57fd93f3e9522ac8eae301cd70abc78b036ed4773e7837ed50e31d0cf0ded1
products:
  - Salesforce Platform
---

# ProcessNode

Describes a step in a process definition. Compare to ProcessInstanceNode, which describes a step in a running process. This object is available in API version 31.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProcessNode](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_processnode.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Description`|Description|textarea| |1000| | |
|`DeveloperName`|Unique Name|string| |80| | |
|`Id`|Process Node ID|id| |18| | |
|`Name`|Name|string| |255| | |
|`ProcessDefinitionId`|Approval Process ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

