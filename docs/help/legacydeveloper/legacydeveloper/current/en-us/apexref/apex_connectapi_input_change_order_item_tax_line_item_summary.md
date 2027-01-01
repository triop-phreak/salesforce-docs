---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c81b61d038d5e827d8ead6760d99047dde857cf28127f0e8901aa667f20b1afa
title: ConnectApi.ChangeOrderItemTaxLineItemSummaryInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_change_order_item_tax_line_item_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_change_order_item_tax_line_item_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b3411216c625ef4368238c4785171779f8d2210989be928ffc0b1a91cf9ec54
description: A change to an order item tax line item summary.
---
# ConnectApi.ChangeOrderItemTaxLineItemSummaryInputRepresentation

A change to an order item tax line item summary.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| changeType | String | Whether a new order item tax line item summary is being created or an existing summary is being updated. Valid values are New or Update. | Required | 66.0 |
| orderItemTaxLineItemSummary | [SObject](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_sobject.htm#apex_methods_system_sobject "Contains methods for the sObject data type.") | The order item tax line item summary sObject representation that contains the changes for the Order Item Tax Line Summary entity. | Required | 66.0 |
| referenceId | String | The unique reference ID for this order tax line item summary. This field is valid only if the Change Type value is New. | Optional | 66.0 |