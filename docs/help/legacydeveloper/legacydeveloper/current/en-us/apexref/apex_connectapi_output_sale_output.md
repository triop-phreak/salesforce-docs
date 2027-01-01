---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 796d92c4ebdb3c233483f94226e67f0e4bf9097a52e5842824707d512e753322
title: ConnectApi.SaleResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_sale_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_sale_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: b85f8ccec4abfa80c1162e25d2cbc4f05296f3fa38a0ed886b6c488948f71404
description: Payment sale response.
---
# ConnectApi.SaleResponse

Payment sale response.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| error | [ConnectApi.​ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.") | Error representation for the payment sale. | 54.0 |
| gatewayResponse | [ConnectApi.​SaleGatewayResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_sale_gateway_response.htm "Sale gateway response.") | Information from the payment gateway following the sale request. | 54.0 |
| payment | [ConnectApi.​PaymentResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_output.htm "Payment output.") | Information about the payment used in the sale request. | 54.0 |
| paymentGateway​Logs | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​GatewayLogResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_gateway_log_output.htm "Gateway log output.")\> | Collection of responses from the gateway following the sale request. | 54.0 |
| paymentGroup | [ConnectApi.​PaymentGroupResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_group.htm "Payment group.") | Payment group used in the sale request. | 54.0 |
| paymentMethod | [ConnectApi.​PaymentMethodResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_method_output.htm "Payment method information response.") | Payment method used in the sale request. | 54.0 |