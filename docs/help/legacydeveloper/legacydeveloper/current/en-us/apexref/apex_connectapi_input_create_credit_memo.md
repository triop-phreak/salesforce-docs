---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 527c415fc9d2204738e2a5a6c022be44adadd8a5981699ff7e8d1549949291f0
title: ConnectApi.CreateCreditMemoInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_create_credit_memo.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_create_credit_memo.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c48860efc9518f12d73e534e8f6beb77e320fa2fa6f6ecd50b7db9d8ffddf62e
description: A list of change orders used to create a credit memo.
---
# ConnectApi.CreateCreditMemoInputRepresentation

A list of change orders used to create a credit memo.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| changeOrderIds | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String> | List of IDs of the change orders. | Required | 48.0 |

#### See Also

- [createCreditMemo(orderSummaryId, creditMemoInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_OrderSummary_static_methods.htm#apex_ConnectAPI_OrderSummary_createCreditMemo_1 "Create a credit memo to represent the refund for one or more change orders associated with an OrderSummary.")