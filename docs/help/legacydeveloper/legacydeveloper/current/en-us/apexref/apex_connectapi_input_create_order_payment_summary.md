---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 2d00ce277f1dd593f08287e053ded24f3e08d5db782bbbe17d9e88e36886efc5
title: ConnectApi.CreateOrderPaymentSummaryInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_create_order_payment_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_create_order_payment_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69c4c6254251cbaf6b6e173b590a30117f76914fb48b6b1c7bf9a3dc671b6795
description: An OrderSummary for which to create an OrderPaymentSummary, with the payment authorization or payments to include in it.
---
# ConnectApi.CreateOrderPaymentSummaryInputRepresentation

An OrderSummary for which to create an OrderPaymentSummary, with the payment authorization or payments to include in it.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| orderSummaryId | String | ID of the OrderSummary. | Required | 48.0 |
| name | String | Name of the OrderPaymentSummary. | Optional | 66.0 |
| payment​AuthorizationId | String | ID of the payment authorization. | Either a payment authorization or at least one payment is required. | 48.0 |
| paymentIds | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String> | List of IDs of the payments. | Either a payment authorization or at least one payment is required. | 48.0 |

#### See Also

- [createOrderPaymentSummary(orderPaymentSummaryInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_OrderPaymentSummary_static_methods.htm#apex_ConnectAPI_OrderPaymentSummary_createOrderPaymentSummary_1 "Create an OrderPaymentSummary for an OrderSummary. Specify a payment authorization or payments that share the same payment method. In an org with the multicurrency feature enabled, the OrderPaymentSummary inherits the CurrencyIsoCode value from the OrderSummary.")