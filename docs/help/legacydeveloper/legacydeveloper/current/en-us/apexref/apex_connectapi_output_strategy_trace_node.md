---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b49473108ca061403791b1730560657452296ebfd45485c89ef1d07c14d3f701
title: ConnectApi.StrategyTraceNode
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_strategy_trace_node.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_strategy_trace_node.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba8384ceae430ee81d79ba6d875f37f6f918185885b9fa0593dd8368b1c69635
description: A trace node for a recommendation strategy execution.
---
# ConnectApi.StrategyTraceNode

A trace node for a recommendation strategy execution.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| inputCount | Integer | Number of items put into the node. | 45.0 |
| messages | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String> | Messages that occurred during node execution. | 45.0 |
| nodeName | String | Name of the node. | 45.0 |
| nodeTime | Long | Time spent processing inside the node. | 45.0 |
| nodeType | String | Type of node. | 45.0 |
| outputCount | Integer | Number of items returned from the node. | 45.0 |
| outputs | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String> | Recommendations that are returned from the node. | 45.0 |
| totalTime | Long | Total time spent processing. | 45.0 |

#### See Also

- [ConnectApi.StrategyTrace](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_strategy_trace.htm "Messages and trace nodes for a recommendation strategy execution.")