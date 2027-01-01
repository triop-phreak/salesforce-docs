---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 8fba7ace02473a6e72f65ae7fd4b1ca4e7689a9cdb4412766e9cb2155056d027
title: ConnectApi.DeliveryRoutingEngineOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_delivery_routing_engine_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_delivery_routing_engine_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb782ef9db802f54caf7300347e46bbc1f29addd04db696bfae0c8d2c9b0fe67
description: Delivery routing engine output, including ranked routes and the best fulfillment locations for each SKU.
---
# ConnectApi.DeliveryRoutingEngineOutputRepresentation

Delivery routing engine output, including ranked routes and the best fulfillment locations for each SKU.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| bestLocations​PerStockKeepingUnit | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.BestLocationPerSKUOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_best_location_per_sku_output.htm "A recommended fulfillment location for a specific SKU, including available quantity and score.")\>> | The best fulfillment locations for each SKU. The map key is the SKU string. | 67.0 |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.")\> | Any errors that were returned. | 67.0 |
| routes | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.RouteOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_route_output.htm "A single possible fulfillment route, including its aggregated score and the locations that make up the route.")\> | Delivery routes ranked by score. | 67.0 |
| success | Boolean | Indicates whether the request succeeded. | 67.0 |