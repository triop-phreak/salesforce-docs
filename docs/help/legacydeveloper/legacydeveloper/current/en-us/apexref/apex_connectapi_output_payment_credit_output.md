---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 351a7103188f5f5f941550a0bdc5d88c2056826201e9fa45aaa14d7e44db689d
title: ConnectApi.PaymentCreditOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_payment_credit_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_credit_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: d14034e15a1ca98e9ac3434f2b6b1c4ce503dd9f348e13396ad4ed053c42f98d
description: The payment credit ID, amount, and order payment summary ID for a newly created payment credit. Represents a single credit transaction that was applied to a specific payment method with the generated credit ID for tracking.
---
# ConnectApi.PaymentCreditOutputRepresentation

The payment credit ID, amount, and order payment summary ID for a newly created payment credit. Represents a single credit transaction that was applied to a specific payment method with the generated credit ID for tracking.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| amount | Double | The amount in the payment credit. | 65.0 |
| orderPaymentSummaryId | String | The order payment summary’s ID. | 65.0 |
| paymentCreditId | String | The created payment credit’s ID. | 65.0 |