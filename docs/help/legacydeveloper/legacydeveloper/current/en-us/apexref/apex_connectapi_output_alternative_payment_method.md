---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 8f5c92891077975414b6994746e4abb6cc1ba43c1228a777f33fff5138ade153
title: ConnectApi.AlternativePaymentMethodOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_alternative_payment_method.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_alternative_payment_method.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0311151975cf5bd3290b366e8cd6d53f539211ed82e59a41d5d00235a639514
description: Alternative payment method details output.
---
# ConnectApi.AlternativePaymentMethodOutput

Alternative payment method details output.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| accountId | String | Salesforce Payments account to which this payment method is linked. | 56.0 |
| comments | String | Details about a record added by a user. Maximum of 1,000 characters. | 56.0 |
| email | String | Email address of the card holder. | 56.0 |
| gatewayToken | String | A unique, alphanumeric ID, called a token, that a payment gateway generates when it first processes a payment. The token replaces the actual payment data so that the data is kept secure. This token is stored as encrypted text, and can be used for recurring payments. | 56.0 |
| gatewayToken​Details | String | Detailed information about the gateway token. | 56.0 |
| name | String | Name that you assign to the payment method object. | 56.0 |