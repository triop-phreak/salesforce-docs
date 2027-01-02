---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cae8607d04dc8a323f9a1c50c91451b13276ee20bee56eddf742d1bebe356a2c
title: ConnectApi.StrategyTraceNode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-strategy-trace-node.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-strategy-trace-node.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b4c352abb80d7b472b77dd2d7a46148b01283fa8b213b829d3092627c66d737
products:
  - Salesforce Platform
---

# ConnectApi.StrategyTraceNode

A trace node for a recommendation strategy execution.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`inputCount`|Integer|Number of items put into the node.|45.0|
|`messages`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|Messages that occurred during node execution.|45.0|
|`nodeName`|String|Name of the node.|45.0|
|`nodeTime`|Long|Time spent processing inside the node.|45.0|
|`nodeType`|String|Type of node.|45.0|
|`outputCount`|Integer|Number of items returned from the node.|45.0|
|`outputs`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|Recommendations that are returned from the node.|45.0|
|`totalTime`|Long|Total time spent processing.|45.0|

**See Also**  


-   [ConnectApi.StrategyTrace](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-strategy-trace.md)

