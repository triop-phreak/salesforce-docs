---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 61ff4602bf750f327118503612157781bd975412f867ef8bea44642359a9a6e7
title: ConnectApi.AuthorizationResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_authorization_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_authorization_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd9c711b2548fcda6634c1435d3f96be61d26c6a8f094da03e38e0c9efe0749d
description: Payment Authorization output representation.
---
# ConnectApi.AuthorizationResponse

Payment Authorization output representation.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| error | [ConnectApi.​ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.") | Error representation for the payment authorization. | 51.0 |
| gatewayResponse | [ConnectApi.​AuthorizationGateway​Response](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_authorization_gateway_response.htm "Payment gateway authorization response representation.") | Gateway response representation for the payment authorization. | 51.0 |
| isMultiCapture​Supported | Boolean | Indicates whether the authorization status from a payment gateway, such as Stripe, supports multiple captures (true) or not (false). | 64.0 |
| payment​Authorization | [ConnectApi.​Payment​AuthorizationResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_authorization_output.htm "Payment authorization output representation.") | Payment authorization representation. | 51.0 |
| paymentGateway​Logs | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​GatewayLog​Response](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_gateway_log_output.htm "Gateway log output.")\> | Gateway log list representation for the payment authorization. | 51.0 |
| paymentGroup | [ConnectApi.​PaymentGroup​Response](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_group.htm "Payment group.") | Payment group representation for the payment authorization. | 51.0 |
| paymentMethod | [ConnectApi.​Payment​MethodResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_method_output.htm "Payment method information response.") | Payment method representation for the payment authorization. | 51.0 |