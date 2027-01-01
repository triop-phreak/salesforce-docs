---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e8f7cb3dd7351599cbfc70f715c70c6d884d2f92e47275e651c560ea3fda71c4
title: ConnectApi.PaymentResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_payment_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4148bec19fe7e356efde89e41a10b037c17cd91a95fc190867c1973fd02d8789
description: Payment output.
---
# ConnectApi.PaymentResponse

Payment output.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| accountId | String | ID of the account related the payment record. | 50.0 |
| amount | Double | Total amount of the payment transaction performed in the payment request. | 50.0 |
| currencyIsoCode | String | Three-letter ISO 4217 currency code associated with the payment output. | 50.0 |
| effectiveDate | Datetime | Date that the payment becomes effective. | 50.0 |
| id | String | ID of the payment record. | 50.0 |
| paymentNumber | String | Number of the payment record created as a result of the request processing. | 50.0 |
| requestDate | Datetime | Date when the payment transaction occurred. | 50.0 |
| status | String | Status of the new payment record. Can be DRAFT, PROCESSED or CANCELLED. | 50.0 |