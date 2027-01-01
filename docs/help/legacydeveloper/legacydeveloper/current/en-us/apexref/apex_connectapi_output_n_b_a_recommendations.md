---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 2442d34d43e7b9eedbb3597a1b4a0fbc434e28d12dd3b33729389272f08ed0b9
title: ConnectApi.NBARecommendations
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_n_b_a_recommendations.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_n_b_a_recommendations.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37ce2baa194ab6647981fa06b3d94d1dca49ec6082bd1f06fed1029dfc5ae2f7
description: Recommendations returned by a recommendation strategy.
---
# ConnectApi.NBARecommendations

Recommendations returned by a recommendation strategy.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| debug | String | Runtime debug information recorded during recommendation strategy execution. | 45.0 |
| errors | String | Runtime errors that occurred during recommendation strategy execution. | 45.0 |
| executionId | String | ID of the recommendation strategy execution. | 45.0 |
| onBehalfOfId | String | ID of the user or entity for which the recommendation strategy was executed. | 45.0 |
| recommendations | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​NBARecommendation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_n_b_a_recommendation.htm "A recommendation returned by a recommendation strategy.")\> | List of recommendations returned by a recommendation strategy. | 45.0 |
| trace | [ConnectApi.​StrategyTrace](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_strategy_trace.htm "Messages and trace nodes for a recommendation strategy execution.") | Trace information for the recommendation strategy execution, if requested. | 45.0 |