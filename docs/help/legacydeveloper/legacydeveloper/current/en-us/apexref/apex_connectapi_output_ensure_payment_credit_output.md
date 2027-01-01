---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c1245b0092ad0a8c6a70366a0e4d49f14478fceee6a3eee95aaeb8469f77ec4e
title: ConnectApi.EnsurePaymentCreditOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_ensure_payment_credit_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_ensure_payment_credit_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4d698e633072df29f598915c19ac13ab9f3328655c7bc316ab4df51f7bd5ed6
description: A list of payment credits created from the credit memo with success status and error information. Shows all payment credits successfully issued to the customer's payment methods and any errors encountered during processing.
---
# ConnectApi.EnsurePaymentCreditOutputRepresentation

A list of payment credits created from the credit memo with success status and error information. Shows all payment credits successfully issued to the customer's payment methods and any errors encountered during processing.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| paymentCredits | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.PaymentCreditOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_credit_output.htm "The payment credit ID, amount, and order payment summary ID for a newly created payment credit. Represents a single credit transaction that was applied to a specific payment method with the generated credit ID for tracking.")\> | The list of payment credits that were created. | 65.0 |