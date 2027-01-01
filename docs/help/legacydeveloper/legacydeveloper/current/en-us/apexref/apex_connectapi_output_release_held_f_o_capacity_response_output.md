---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: dab8974666710c0245e73f9ddf40e2536e8149a049ca00b2f26e2ad9978ab2a1
title: ConnectApi.ReleaseHeldFOCapacityResponseOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_release_held_f_o_capacity_response_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_release_held_f_o_capacity_response_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2a9385ac5aad110d43aed35716a9b2a15c07ae420bb56ba8dcaf73697506ba1
description: Response to a request to release held fulfillment order capacity at one or more locations.
---
# ConnectApi.ReleaseHeldFOCapacityResponseOutputRepresentation

Response to a request to release held fulfillment order capacity at one or more locations.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| capacityResponses | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​CapacityResponse​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_capacity_response_output.htm "Response to a request related to a location’s fulfillment capacity.")\> | List of responses to the requests to release held fulfillment order capacity at individual locations. | 55.0 |