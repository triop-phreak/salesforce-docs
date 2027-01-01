---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 102316e0faf7afade9eafa1cb36c994278e6e595a707040de727692507d49c40
title: ConnectApi.PaymentAuthorizationResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_payment_authorization_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_authorization_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccae98810ec745dd8bcfffd7d3d893ec72c776cc72b25dab8d498e67efe3e022
description: Payment authorization output representation.
---
# ConnectApi.PaymentAuthorizationResponse

Payment authorization output representation.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| accountId | String | Salesforce account for the payment authorization. | 51.0 |
| amount | Double | Amount that the gateway authorized for the payment transaction. | 51.0 |
| currencyIsoCode | String | Three-letter ISO 4217 currency code associated with the payment group record. | 51.0 |
| effectiveDate | Datetime | Date that the authorization becomes effective. | 51.0 |
| expirationDate | Datetime | Date that the authorization expires. | 51.0 |
| id | String | ID of the payment authorization record. | 51.0 |
| paymentAuthorizationNumber | String | System-defined number for the payment authorization record. | 51.0 |
| requestDate | Datetime | Date that the authorization occurred. | 51.0 |
| status | String | Status of the payment authorization as returned by the gateway. | 51.0 |