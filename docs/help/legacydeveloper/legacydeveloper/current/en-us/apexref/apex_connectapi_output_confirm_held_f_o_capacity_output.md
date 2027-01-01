---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c5160eca09affa89106baecacb53c6f076a75c9f11bb567314a094e81aa2e775
title: ConnectApi.ConfirmHeldFOCapacityOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_confirm_held_f_o_capacity_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_confirm_held_f_o_capacity_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3db71a14eb42a0f95a708f4e688074c4f5a42e86be30719e9d7d4d483fd0d19
description: Response to a request to confirm held fulfillment order capacity at one or more locations. Can correspond to one action call.
---
# ConnectApi.ConfirmHeldFOCapacityOutputRepresentation

Response to a request to confirm held fulfillment order capacity at one or more locations. Can correspond to one action call.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_base_output.htm "Base Order Management output class.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| confirmHeldFO​CapacityResponses | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ConfirmHeldFO​CapacityResponse​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_confirm_held_f_o_capacity_response_output.htm "Response to a request to confirm held fulfillment order capacity at one or more locations.")\> | List of responses to the requests to confirm held fulfillment order capacity at one or more locations. | 55.0 |