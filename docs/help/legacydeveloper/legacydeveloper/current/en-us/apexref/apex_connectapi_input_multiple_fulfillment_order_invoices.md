---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a71fb17711887f987e73f6b28b6c20b82295749094084506ea9d1a73a65fa512
title: ConnectApi.MultipleFulfillmentOrderInvoicesInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_multiple_fulfillment_order_invoices.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_multiple_fulfillment_order_invoices.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7cff219c60e24819543392840b70392f3adf959321296c2e1010d4c32691e62
description: The FulfillmentOrders to create Invoices for.
---
# ConnectApi.MultipleFulfillmentOrderInvoicesInputRepresentation

The FulfillmentOrders to create Invoices for.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| fulfillmentOrderIds | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String> | List of IDs of FulfillmentOrders to create Invoices for. | At least one ID is required. | 52.0 |