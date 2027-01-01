---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: bdc4a4e378f1739036192b308111db2c15f8a3a5c82b01e013f04f858ba7666e
title: ConnectApi.ReferencedRefundResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_refund_service_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_refund_service_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 814ff3ddde23771994e9387eed92a577788fcc38e841f3cca1be455cc0e5df62
description: Refund comprehensive output.
---
# ConnectApi.ReferencedRefundResponse

Refund comprehensive output.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| error | [ConnectApi.​ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.") | Error response representation for the refund. | 50.0 |
| gatewayResponse | [ConnectApi.​RefundGatewayResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_refund_gateway_response.htm "Refund gateway response.") | Gateway response received for the processed refund request. | 50.0 |
| paymentGatewayLogs | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​GatewayLogResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_gateway_log_output.htm "Gateway log output.")\> | Gateway log collection representation for the refund. | 50.0 |
| paymentGroup | [ConnectApi.​PaymentGroupResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_group.htm "Payment group.") | Payment group associated with the refund. | 50.0 |
| refund | [ConnectApi.​RefundResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_refund_output.htm "Refund output.") | Refund response representation. | 50.0 |