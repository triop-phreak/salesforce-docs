---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 5d2634fc48bea7ce5f5d9ade7d516780827fd7871c3f45d82fbe0c8f2de3402e
title: ConnectApi.HoldFOCapacityResponseOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_hold_f_o_capacity_response_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_hold_f_o_capacity_response_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ecd65f7c3b1db0867b0aab2c35c3139dcf1f48aa3b1b18264e558b18720e003
description: Response to a request to hold fulfillment order capacity at one or more locations.
---
# ConnectApi.HoldFOCapacityResponseOutputRepresentation

Response to a request to hold fulfillment order capacity at one or more locations.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| capacityResponses | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​CapacityResponse​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_capacity_response_output.htm "Response to a request related to a location’s fulfillment capacity.")\> | List of responses to the requests to hold fulfillment order capacity at individual locations. | 55.0 |