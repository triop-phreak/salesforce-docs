---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 707e9cc05ee5d39784a5a00fa37db022a17a02ef3d169692f5b84697b93aca82
title: ConnectApi.PaymentInfoInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_payment_info.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_payment_info.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd3bbf7e8f137816fdd7a1369d28b3d266284e207c47770817363fa66df83d05
description: Payment information about additional funds required for an order.
---
# ConnectApi.PaymentInfoInputRepresentation

Payment information about additional funds required for an order.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| lastPaymentGatewayLogId | String | Last payment gateway log ID for the new order payment summary. | Optional | 60.0 |
| name | String | Overrides the default name of the order payment summary created. | Optional | 60.0 |
| paymentAuthorizationId | String | Payment authorization ID to be used if needed to fund the exchange order. | Optional | 60.0 |
| paymentIds | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String\> | Payment IDs for the new order payment summary. | Optional | 60.0 |
| paymentMethodId | String | Payment method ID for the new order payment summary. | Optional | 60.0 |