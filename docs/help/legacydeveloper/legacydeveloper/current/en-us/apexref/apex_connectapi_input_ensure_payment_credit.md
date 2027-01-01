---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 740290dc0dae6aa353f30a2bb10574440448463508b62f6ec32cc1f4ef4e683d
title: ConnectApi.EnsurePaymentCreditInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_ensure_payment_credit.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_ensure_payment_credit.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00ea305715ab16b6d69d6dae959edf70834009e5cef074263bab8332f42eddce
description: The credit memo information and, optionally, the payment sequence details for issuing credits. The credit memo amount is distributed to the payment methods specified in the payment sequence until the amount is fully applied. If you don’t specify a payment sequence, the default payment sequence for Ensure Payment is used.
---
# ConnectApi.EnsurePaymentCreditInputRepresentation

The credit memo information and, optionally, the payment sequence details for issuing credits. The credit memo amount is distributed to the payment methods specified in the payment sequence until the amount is fully applied. If you don’t specify a payment sequence, the default payment sequence for Ensure Payment is used.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| creditMemo | CreditMemoInputRepresentation | The credit memo that’s being credited. | Required | 65.0 |
| paymentCreditSequence | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<ConnectApi.PaymentCreditSequenceInputRepresentation\> | The ordering sequence of payments being used for the payment credit application. | Optional | 65.0 |