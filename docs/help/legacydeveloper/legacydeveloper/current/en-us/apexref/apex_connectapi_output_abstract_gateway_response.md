---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 79111b07da1cc44f02643e602f87fc2c93beeb5f9a6530e03960a93f206bdf89
title: ConnectApi.AbstractGatewayCommonResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_abstract_gateway_response.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_gateway_response.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 626784a4de68dbc164b57e39c995e5bd93cea7f543e040ba6be7afc8953eac55
description: Payment gateway response fields commonly used in payment services.
---
# ConnectApi.AbstractGatewayCommonResponse

Payment gateway response fields commonly used in payment services.

This class is abstract.

Superclass of [ConnectApi.AbstractGatewayResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_gateway_txn_response.htm "Payment gateway response fields used in sale, authorization, and capture services.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| gatewayAvsCode | String | Used to verify the address mapped to a payment method when the payments platform requests tokenization from the payment gateway. | 50.0 |
| gatewayDate | Datetime | Date when the notification occurred. Some gateways don’t send this value. | 50.0 |
| gatewayMessage | String | Error messages that the gateway returned for the notification request. Maximum length of 255 characters. | 50.0 |
| gatewayResultCode | String | Gateway-specific result code. You can map the result code to a Salesforce-specific result code. Maximum length of 64 characters. | 50.0 |
| gatewayResultCodeDescription | String | A description of the gateway-specific result code that a payment gateway returned. Maximum length of 1,000 characters. | 50.0 |
| salesforceResultCode | String | The Salesforce result code for the gateway result code. | 50.0 |