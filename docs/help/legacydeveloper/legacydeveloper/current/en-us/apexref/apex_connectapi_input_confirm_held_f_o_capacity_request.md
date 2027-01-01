---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a04e6615ccd6887d547bf386493887a7afe3b900c4d8df9b3403a18ff4d3c4e8
title: ConnectApi.ConfirmHeldFOCapacityRequestInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_confirm_held_f_o_capacity_request.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_confirm_held_f_o_capacity_request.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf8f11eadc0e7af9ce2804bf716e6987505072a1c7b502191bbf0a27bbf3adbf
description: Request to confirm held fulfillment order capacity at one or more locations.
---
# ConnectApi.ConfirmHeldFOCapacityRequestInputRepresentation

Request to confirm held fulfillment order capacity at one or more locations.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| allOrNothing | Boolean | Controls whether a single failed request cancels all other requests in the list (true) or whether some requests can succeed if others fail (false). The default value is false. | Optional | 55.0 |
| capacityRequests | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​CapacityRequest​InputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_capacity_request.htm "Request related to a location’s fulfillment order capacity.")\> | List of requests to confirm held fulfillment order capacity. Each request is for one fulfillment order assigned to one location. | Required | 55.0 |