---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a8c26e258efb3ea485f23e4ac01a3dc23d2e9f226380a6c5d920aa026cb7d2c0
title: ConnectApi.ReleaseHeldFOCapacityOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_release_held_f_o_capacity_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_release_held_f_o_capacity_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26707448fbe586617dc9a2af03510c4c5773798bcf8e565f695097c9094ee0e6
description: Response to a request to confirm held fulfillment order capacity at one or more locations. Can correspond to one action call.
---
# ConnectApi.ReleaseHeldFOCapacityOutputRepresentation

Response to a request to confirm held fulfillment order capacity at one or more locations. Can correspond to one action call.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_base_output.htm "Base Order Management output class.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| releaseHeldFO​CapacityResponses | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ReleaseHeldFO​CapacityResponse​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_release_held_f_o_capacity_response_output.htm "Response to a request to release held fulfillment order capacity at one or more locations.")\> | List of responses to the requests to confirm held fulfillment order capacity at one or more locations. | 55.0 |