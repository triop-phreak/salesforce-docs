---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 0c8a4381ad9f7aad420b17c390b6403c4db9e90f9473b102a621a207a09ef642
title: ConnectApi.CdpActionResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cdp_action_response_base.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_action_response_base.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73bc2412958e06e77959408c0eff555e20c432ead76ead7521d0dd0a45f4020d
description: Customer Data Platform action response.
---
# ConnectApi.CdpActionResponse

Customer Data Platform action response.

This class is abstract.

Superclass of:

- [ConnectApi.CdpCalculatedInsightStandardActionResponseRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_calculated_insight_action_run_response.htm "Response of the calculated insight run action.")
- [ConnectApi.CdpSegmentActionOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_segment_action_output.htm "Segment action.") in API version 59.0 and later.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​CdpErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_error.htm "Error response.")\> | List of errors that resulted from the action. | 57.0 |
| success | Boolean | Indicates whether the call was successful (true) or not (false). | 57.0 |