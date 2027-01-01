---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1023a03485413d506aba54d68801f5913bc9de6fe01d29396b48262c760506e7
title: ConnectApi.CaptureResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_capture_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_capture_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: aea7b1bf4987ba03878dc73489e8e3e3dcf78227d56f7e96ed13aa27a0946fa9
description: Capture output.
---
# ConnectApi.CaptureResponse

Capture output.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| error | [ConnectApi.​ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.") | Error response representation for an authorization capture. | 50.0 |
| gatewayResponse | [ConnectApi.​CaptureGatewayResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_capture_gateway_response.htm "Gateway capture response.") | Gateway log response containing details about gateway logs created during the process of the capture request. | 50.0 |
| payment | [ConnectApi.​PaymentResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_output.htm "Payment output.") | Payment response object for the capture request. Contains the information related to a payment object created during request processing. | 50.0 |
| paymentGatewayLogs | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​GatewayLogResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_gateway_log_output.htm "Gateway log output.")\> | Gateway log collection for an authorization capture. | 50.0 |
| paymentGroup | [ConnectApi.​PaymentGroupResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_group.htm "Payment group.") | Payment group associated with the capture request. | 50.0 |