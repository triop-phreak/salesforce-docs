---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 8e7aaccc0d09d34517bff62cc2d48af958d29a28876d86eed5879d5af1f18ab9
title: ConnectApi.RouteLocationOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_route_location_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_route_location_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81362a098131622fece91c0ac7e524950afb5ade48d297bb7587c6ed20003622
description: A fulfillment location within a route, including the products fulfilled from that location.
---
# ConnectApi.RouteLocationOutputRepresentation

A fulfillment location within a route, including the products fulfilled from that location.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.")\> | Any errors that were returned. | 67.0 |
| location | String | The location's ID. | 67.0 |
| products | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.RouteProductOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_route_product_output.htm "A product allocated to a fulfillment location within a route, including its allocated quantity and score.")\> | Products fulfilled from this location. | 67.0 |
| success | Boolean | Indicates whether the request succeeded. | 67.0 |