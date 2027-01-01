---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 50677a27318f167583c884dd2cfdf25e74c66023d4cd44dafd0d06f524bdc21e
title: ConnectApi.GetFOCapacityValuesOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_get_f_o_capacity_values_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_get_f_o_capacity_values_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f0bead421b29071eeb943ff40f21269fbfd9ee0d8baf57ec0c1a57b1c7cf2f4
description: Response to a request for fulfillment order capacity values for one or more locations.
---
# ConnectApi.GetFOCapacityValuesOutputRepresentation

Response to a request for fulfillment order capacity values for one or more locations.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_base_output.htm "Base Order Management output class.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| locations | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​LocationCapacity​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_location_capacity_output.htm "Fulfillment order capacity values for a location.")\> | List of fulfillment order capacity values for one or more locations. | 55.0 |