---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1eef132aa6beac93485fe26192a0aae704f6bf6156131a654a2f06d433d3a679
title: ConnectApi.NBAFlowAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-n-b-a-flow-action.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-n-b-a-flow-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09e777309926cbe600365bac45c037b695f7bd0c9b4ca1f2c0bee5f34d3db5c1
products:
  - Salesforce Platform
---

# ConnectApi.NBAFlowAction

A recommended flow.

Subclass of [ConnectApi.AbstractNBAAction](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-n-b-a-action.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`flowLabel`|String|Label of the recommended flow.|47.0|
|`flowType`|[`ConnectApi.​NBAFlowType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapinbaflowtype)|Type of recommended flow. Values are:<ul><li>`AutoLaunchedFlow`—Autolaunched flow that runs in the background.</li><li>`Flow`—Screen flow that accepts user inputs.</li></ul>|47.0|
|`id`|String|ID of the flow.|45.0|
|`name`|String|Name of the flow.|45.0|

