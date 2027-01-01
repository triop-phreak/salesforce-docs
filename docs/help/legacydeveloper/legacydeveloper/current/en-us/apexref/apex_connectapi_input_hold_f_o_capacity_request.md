---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 365fa9268486a4a341280ff4b6b7acef9e76c12c85ba832b81ed56d8aec648c2
title: ConnectApi.HoldFOCapacityRequestInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_hold_f_o_capacity_request.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_hold_f_o_capacity_request.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e49bd6ee6794644804af61d61f1acaa1c0fff5c3be58bafd95d42e02183ed28c
description: Request to hold fulfillment order capacity at one or more locations.
---
# ConnectApi.HoldFOCapacityRequestInputRepresentation

Request to hold fulfillment order capacity at one or more locations.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| allOrNothing | Boolean | Controls whether a single failed request cancels all other requests in the list (true) or whether some requests can succeed if others fail (false). The default value is false. | Optional | 55.0 |
| capacityRequests | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​CapacityRequest​InputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_capacity_request.htm "Request related to a location’s fulfillment order capacity.")\> | List of requests to hold fulfillment order capacity. Each request is for one fulfillment order at one location. | Required | 55.0 |