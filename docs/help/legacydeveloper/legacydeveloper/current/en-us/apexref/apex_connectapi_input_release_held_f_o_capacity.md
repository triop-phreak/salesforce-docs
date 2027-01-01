---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e315379c386fed3c668dec7a59dd1ddc9cfff6b2483da96db86143dd331535fb
title: ConnectApi.ReleaseHeldFOCapacityInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_release_held_f_o_capacity.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_release_held_f_o_capacity.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe47d3700569c41035b546a9502c177781a115d9474bc5779e3b344a8a72cfa1
description: Request to release held fulfillment order capacity at one or more locations. Can correspond to one action call.
---
# ConnectApi.ReleaseHeldFOCapacityInputRepresentation

Request to release held fulfillment order capacity at one or more locations. Can correspond to one action call.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| releaseHeldFO​CapacityRequests | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ReleaseHeldFO​CapacityRequest​InputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_release_held_f_o_capacity_request.htm "Request to release held fulfillment order capacity at one or more locations.")\> | List of requests to release held fulfillment order capacity at one or more locations. | Required | 55.0 |