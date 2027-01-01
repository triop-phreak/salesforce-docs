---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b80f3897aad67f8a52c6b97a8cb3d434b7b95d7d31aabdb0225f33d36f6f2870
title: ConnectApi.PaymentMethodResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_payment_method_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_method_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e9150a30c0b6f9c1b9dfce94e6aa27eda4e1469ae19bf5539b4073c1bd0fcc8
description: Payment method information response.
---
# ConnectApi.PaymentMethodResponse

Payment method information response.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| accountId | String | Salesforce Payments account to which this payment method is linked. | 51.0 |
| id | String | ID of the payment method. | 51.0 |
| paymentMethod​Details | [ConnectApi.​PaymentMethod​Details](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_method_details.htm "Details about the payment method.") | Details about the payment method. |  |
| status | String | Status of the payment method. | 51.0 |