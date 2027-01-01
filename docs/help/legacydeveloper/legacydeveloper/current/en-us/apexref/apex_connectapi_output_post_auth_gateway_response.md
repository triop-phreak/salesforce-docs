---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 69517ca98afefc18b3cfeb728595777ef24f60d602d6660a2c71694e5a881702
title: ConnectApi.PostAuthGatewayResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_post_auth_gateway_response.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_post_auth_gateway_response.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94775462d114c9a4741cf4d062b091600d3f5189b23932efc8d7d06fe27d3469
description: Gateway response after confirmation that the merchant is ready to capture payment of an existing pre-authorized transaction.
---
# ConnectApi.PostAuthGatewayResponse

Gateway response after confirmation that the merchant is ready to capture payment of an existing pre-authorized transaction.

Sublass of [ConnectApi.AbstractGatewayResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_gateway_txn_response.htm "Payment gateway response fields used in sale, authorization, and capture services.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| gateway​AuthorizationCode | String | Code used to authorize the payment that the payment gateway is processing. | 54.0 |
| paymentMethod​Details | [ConnectApi.​PaymentMethod​Details](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_method_details.htm "Details about the payment method.") | Details about the payment method. | 54.0 |