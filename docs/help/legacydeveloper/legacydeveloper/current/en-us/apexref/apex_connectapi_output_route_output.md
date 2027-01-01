---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 35d4bd46a7b9b3502da20c1f211fc7087799d44f3aa16902bd97d81bcba23dc1
title: ConnectApi.RouteOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_route_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_route_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6249434e5085eea35b6e7051ccad22cfa0b3ea2810bf8b23ddf7e3596bb43956
description: A single possible fulfillment route, including its aggregated score and the locations that make up the route.
---
# ConnectApi.RouteOutputRepresentation

A single possible fulfillment route, including its aggregated score and the locations that make up the route.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.")\> | Any errors that were returned. | 67.0 |
| locations | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.RouteLocationOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_route_location_output.htm "A fulfillment location within a route, including the products fulfilled from that location.")\> | The fulfillment locations that make up this route. | 67.0 |
| success | Boolean | Indicates whether the request succeeded. | 67.0 |
| totalScore | Double | The aggregated score for this route. | 67.0 |