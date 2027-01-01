---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 6647a754eba1a2e415574d0aea1a06d1eefa38c7fb553d6086123eb43ca55cbb
title: ConnectApi.LocationCapacityOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_location_capacity_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_location_capacity_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f3503279908b6734545d8f6268692b28b79e34602575498a0fa6385d1f5f279
description: Fulfillment order capacity values for a location.
---
# ConnectApi.LocationCapacityOutputRepresentation

Fulfillment order capacity values for a location.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| assigned | Integer | Value of the location’s Assigned Fulfillment Order Count. | 55.0 |
| capacity | Integer | Value of the location’s Fulfillment Order Capacity. This property represents the location’s maximum capacity. | 55.0 |
| error | [ConnectApi.​ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.") | Error returned by the request, if any. | 55.0 |
| heldCapacity | Integer | Number of fulfillment orders that the location is holding capacity for. | 55.0 |
| locationId | String | ID of the location. | 55.0 |