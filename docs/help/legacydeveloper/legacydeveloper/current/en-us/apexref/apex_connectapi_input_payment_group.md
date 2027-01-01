---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 41a7bf477ed2c7402752f5819d4e8f793fa55785dcda2ecd1346e3b214c4c360
title: ConnectApi.PaymentGroupRequest
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_payment_group.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_payment_group.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97c9bcbbbde4ed09aab2b94f979220289f61a35d1193667db4b023e6239088ca
description: Payment group input consumed by a payment group service.
---
# ConnectApi.PaymentGroupRequest

Payment group input consumed by a payment group service.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| createPaymentGroup | Boolean | Specifies whether Salesforce needs to create a payment group (true) or not (false). | Optional | 50.0 |
| currencyIsoCode | String | Three-letter ISO 4217 currency code associated with the payment group record. | Optional | 50.0 |
| id | String | ID of the payment group record. | Optional | 50.0 |
| sourceObjectId | String | Source object ID of the payment group record. Supports only OrderId. | Optional | 50.0 |