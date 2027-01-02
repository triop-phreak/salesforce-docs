---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe86ddf081c36324bba3ed685d446df771ce10e75b799df82fbc29b97705034a
title: ConnectApi.StrategyTrace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-strategy-trace.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-strategy-trace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f84b33fc91ef5d618ccc449e7a15a1554eafb6faac6c53dc0d759fa213feb326
products:
  - Salesforce Platform
---

# ConnectApi.StrategyTrace

Messages and trace nodes for a recommendation strategy execution.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`messages`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|Messages and errors from the strategy execution.|45.0|
|`nodes`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​StrategyTraceNode`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-strategy-trace-node.md)>|Nodes of the strategy execution used for debugging.|45.0|

**See Also**  


-   [ConnectApi.NBARecommendations](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-n-b-a-recommendations.md)

