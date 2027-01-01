---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 2a0b53c45b8ba738a0379b9f8fab234d48bff223c28373b54b8c93fb2459d72a
title: ConnectApi.HoldFOCapacityInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_hold_f_o_capacity.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_hold_f_o_capacity.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: be55193d6f481d694c8b59e9c13e6ad53f2fb1f473b9d0e54dd6b1d5a717cbee
description: Request to hold fulfillment order capacity at one or more locations. Can correspond to one action call.
---
# ConnectApi.HoldFOCapacityInputRepresentation

Request to hold fulfillment order capacity at one or more locations. Can correspond to one action call.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| holdFOCapacity​Requests | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​HoldFOCapacity​RequestInput​Representation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_hold_f_o_capacity_request.htm "Request to hold fulfillment order capacity at one or more locations.")\> | List of requests to hold fulfillment order capacity at one or more locations. | Required | 55.0 |