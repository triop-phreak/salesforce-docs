---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: cdd0281b071c87d2c2b2f26384c72fce84c33873fcee6f996349075ba42d88c3
title: ConnectApi.SaleApiPaymentMethodRequest
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_sale_api_payment_method.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_sale_api_payment_method.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe9df2acd2fa24a182d7993a336afeb9afbc67605055ef51f577a0f1c2cf7aef
description: Payment method request for sale.
---
# ConnectApi.SaleApiPaymentMethodRequest

Payment method request for sale.

Subclass of [ConnectApi.BaseApiPaymentMethodRequest](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_base_api_payment_method.htm "Payment method API input representation.").

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| cardPaymentMethod | [ConnectApi.CardPaymentMethodRequest](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_card_payment_method.htm "Card payment method input representation.") | Payment method used in a sale request. | Required | 54.0 |