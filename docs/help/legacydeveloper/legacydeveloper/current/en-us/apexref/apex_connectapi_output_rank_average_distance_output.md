---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1025e460622c8470032eb895b8db92ca2a200c90b6b7fa4bbf7cb8edad255861
title: ConnectApi.RankAverageDistanceOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_rank_average_distance_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_rank_average_distance_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f4d83851b89dfb819cb992cbe85a2c6be1c847f5b5acbf50a76a2a60aa16811
description: The results of calculating the average distances from sets of inventory locations to an order recipient.
---
# ConnectApi.RankAverageDistanceOutputRepresentation

The results of calculating the average distances from sets of inventory locations to an order recipient.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_base_output.htm "Base Order Management output class.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| distanceUnit | String | The specified unit of distance (miles or kilometers). | 51.0 |
| results | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​AverageDistanceResult​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_average_distance_result_output.htm "Wraps inventory location shipping distance calculation results.")\> | The results of the shipping distance calculations. | 51.0 |