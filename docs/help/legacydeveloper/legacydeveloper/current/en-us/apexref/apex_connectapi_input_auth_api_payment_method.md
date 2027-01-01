---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: da12b4ce9e8175b705135fb47951c7487ddb79c34bcccbab21e8bef98a8a9a69
title: ConnectApi.AuthApiPaymentMethodRequest
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_auth_api_payment_method.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_auth_api_payment_method.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f3d73b83d4da901355f0c194cfed0a5d3ee204ab1644d5450293873e9bd039e
description: Payment method input representation for payment authorizations.
---
# ConnectApi.AuthApiPaymentMethodRequest

Payment method input representation for payment authorizations.

Subclass of [ConnectApi.BaseApiPaymentMethodRequest](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_base_api_payment_method.htm "Payment method API input representation.").

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| card​PaymentMethod | [ConnectApi.Card​PaymentMethodRequest](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_card_payment_method.htm "Card payment method input representation.") | Card payment method information. | Required | 51.0 |