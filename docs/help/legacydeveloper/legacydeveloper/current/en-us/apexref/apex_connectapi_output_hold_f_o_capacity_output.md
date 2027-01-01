---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b76e342f0f941787a80a76aae679aaf0805df920cd56746b55a59bf4781ca27a
title: ConnectApi.HoldFOCapacityOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_hold_f_o_capacity_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_hold_f_o_capacity_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e84ef47a3fe6df930de1f59afaf40a29fc482fbd42141511c5d46207968e68eb
description: Response to a request to hold fulfillment order capacity at one or more locations. Can correspond to one action call.
---
# ConnectApi.HoldFOCapacityOutputRepresentation

Response to a request to hold fulfillment order capacity at one or more locations. Can correspond to one action call.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_base_output.htm "Base Order Management output class.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| holdFOCapacity​Responses | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​HoldFOCapacity​ResponseOutput​Representation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_hold_f_o_capacity_response_output.htm "Response to a request to hold fulfillment order capacity at one or more locations.")\> | List of responses to the requests to hold fulfillment order capacity at one or more locations. | 55.0 |