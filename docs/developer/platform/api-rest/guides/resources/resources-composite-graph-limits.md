---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93eadfb03972332ba73501c22f08045036ea85305258b12c20b3e1a84de10330
title: Composite Graph Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-composite-graph-limits.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-composite-graph-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6700332574116a9d2d1ad5a49149c7b475147d2cc282a2de228cf013990e5e3a
products:
  - Salesforce Platform
---

# Composite Graph Limits

These limits are specific to composite graph resources. Review the platform API limits and allocations for a comprehensive list of all applicable limits to composite graph API resources.

## General Limits on Graphs

| Item                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Limit |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----- |
| Maximum number of graphs in one payload.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 75    |
| Maximum depth of a graph.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 15    |
| Maximum number of nodes used in one graph.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 500   |
| Maximum number of different nodes in one payload. Nodes are considered different if they use resources from different API versions, a different HTTP method, or different types of objects. For example, `/services/data/v50.0/sobjects/account` and `/services/data/v52.0/sobjects/account` are considered different; **GET** `/services/data/v52.0/sobjects/account` and **PATCH** `/services/data/v52.0/sobjects/account` are considered different; and `/services/data/vXX.X/sobjects/account` and `/services/data/vXX.X/sobjects/contact` are considered different. | 15    |
| Maximum number of graph failures within one request. When processing a composite graph request, if the number of graph failures exceeds the maximum limit of 14, processing is halted for the remaining graphs in the request. The response includes errors for the failed graphs, and the status for the remaining graphs is shown as `PROCESSING_HALTED`.                                                                                                                                                                                                              | 14    |

## Limits on Nodes

| Item                                              | Limit                                                                                     |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Maximum number of nodes supported in one payload. | 500. For example, there can be one graph with 500 nodes, or 50 graphs with 10 nodes each. |


**See Also**

- [API Request Limits and Allocations](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm)
