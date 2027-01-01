---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d69fff03d8304236ff1c820335a30b1c623a2cd86eb0b8b97fe2f8e4f55e97ef
title: ConnectApi.AbstractBaseSequenceInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_abstract_base_sequence.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_abstract_base_sequence.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbe24331816279c1192ac43f1c696e078f3f93b6540f9db8f137ba9e5ec74768
description: The sequence for refunds and payment credits.
---
# ConnectApi.AbstractBaseSequenceInputRepresentation

The sequence for refunds and payment credits.

This class is abstract.

Superclass of:

- [ConnectApi.RefundSequenceItemInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_refund_sequence_item.htm "The Order Payment Summary ID and amount for the individual refund items in a sequence. Each item has a payment method and refund amount to be processed for that method.")
- [ConnectApi.PaymentCreditSequenceItemInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_payment_credit_sequence_item.htm "Order Payment Summary ID, credit amount, and credit type for individual payment credit items. Each item represents a specific payment method and the amount of credit to be applied to it with the type of credit transaction.")

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| amount | Double | The amount being refunded. | Required | 65.0 |
| orderPaymentSummaryId | String | The order payment summary’s ID. | Required | 65.0 |