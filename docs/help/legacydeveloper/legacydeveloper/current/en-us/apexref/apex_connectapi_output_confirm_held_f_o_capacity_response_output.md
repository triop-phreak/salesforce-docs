---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 6cc3c086d3d403ee269653b72d8a2fbfe23ec62c0084e4299fc137a289280a1e
title: ConnectApi.ConfirmHeldFOCapacityResponseOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_confirm_held_f_o_capacity_response_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_confirm_held_f_o_capacity_response_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb8bcf67b0c0f0b42e1faaa98cef5cf8bdc45959f1d345c4d03f71dff3cebf39
description: Response to a request to confirm held fulfillment order capacity at one or more locations.
---
# ConnectApi.ConfirmHeldFOCapacityResponseOutputRepresentation

Response to a request to confirm held fulfillment order capacity at one or more locations.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| capacityResponses | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​CapacityResponse​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_capacity_response_output.htm "Response to a request related to a location’s fulfillment capacity.")\> | List of responses to the requests to confirm held fulfillment order capacity at individual locations. | 55.0 |