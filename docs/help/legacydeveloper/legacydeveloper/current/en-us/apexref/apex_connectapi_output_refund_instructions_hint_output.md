---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 3f7b57bc3951f7658ad490fc0759893a5760de964d2c94a1172986f6177d83c0
title: ConnectApi.RefundInstructionsHintOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_refund_instructions_hint_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_refund_instructions_hint_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce0da6151ac278864f19929a75035f79ed28bef0b66b60d354b08490b9eb6132
description: Instructions showing the sequence in which credits and refunds were issued to the customer.
---
# ConnectApi.RefundInstructionsHintOutputRepresentation

Instructions showing the sequence in which credits and refunds were issued to the customer.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| paymentCreditSequence | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.PaymentCreditSequenceItemOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_payment_credit_sequence_item_output.htm "The representation of individual payment credit items. Each item represents a specific payment method and the amount of credit to be applied to it.")\> | The representation of individual payment credit items. Each item represents a specific payment method and the amount of credit to be applied to it. | 65.0 |
| refundSequence | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.RefundSequenceItemOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_refund_sequence_item_output.htm "The order payment summary ID and amount of the processed refund items.")\> | The order payment summary ID and value of the processed refund items. | 65.0 |