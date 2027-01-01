---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 2888224f64b55183377f87046c2381a473bf312580475d6b8bf7f8cbbc43e446
title: ConnectApi.PaymentCreditSequenceInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_payment_credit_sequence.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_payment_credit_sequence.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ffa2993461c5bb0faab8af0db595f1ca51a669f03cd6649fdceba1c0f85fe0f
description: The order in which the credit amount is applied to specified payment methods. The sequence determines the order that the credit is applied to each payment during processing. The amount credited to each payment method is determined in each order payment summary.
---
# ConnectApi.PaymentCreditSequenceInputRepresentation

The order in which the credit amount is applied to specified payment methods. The sequence determines the order that the credit is applied to each payment during processing. The amount credited to each payment method is determined in each order payment summary.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| amount | Double | The amount of the payment credit. | Required | 65.0 |
| creditType | String | The type of credit to be used. This value is based on the Credit Type field of the Payment Credit Transaction, which is customizable. | Required | 65.0 |
| orderPaymentSummaryId | String | An ordered list of payment summaries that determines what payment methods the amount is credited to and in what order. | Required | 65.0 |