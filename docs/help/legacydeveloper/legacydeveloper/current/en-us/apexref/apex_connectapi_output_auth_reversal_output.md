---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ea072d2b83e446a739a03e67027cedb72fc6c80c82d1ec6be175fafb175ecf08
title: ConnectApi.AuthorizationReversalResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_auth_reversal_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_auth_reversal_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24a75e66f9799f5e1527274d0959ac092164460f9d562dfcd7ad15204208016a
description: Authorization Reversal output representation.
---
# ConnectApi.AuthorizationReversalResponse

Authorization Reversal output representation.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| error | [ConnectApi.​ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.") | Error response representation for the authorization reversal. | 51.0 |
| gatewayResponse | [ConnectApi.​AuthReversal​GatewayResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_auth_reversal_gateway_response.htm "Authorization Reversal Gateway Response Representation.") | Gateway response representation for authorization reversal. | 51.0 |
| paymentAuthAdjustment | [ConnectApi.​PaymentAuth​AdjustmentResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_auth_adjustment_output.htm "Authorization Adjustment output representation.") | Payment authorization adjustment response representation for the authorization reversal. | 51.0 |
| paymentGatewayLogs | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​GatewayLogResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_gateway_log_output.htm "Gateway log output.")\> | Gateway log collection representation for the authorization reversal. | 51.0 |