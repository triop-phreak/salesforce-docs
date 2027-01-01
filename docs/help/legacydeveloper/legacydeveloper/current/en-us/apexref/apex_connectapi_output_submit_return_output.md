---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 82771226d0b7418f90e5ae9407f60e0c1cbbc28ba8d360d6f3289038360d3ee0
title: ConnectApi.SubmitReturnOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_submit_return_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_submit_return_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77c8914b5b5f68abfea790409d42b802440c011f739ec609cf49f6a55b0a2632
description: ID of the change order created for a return action, and a set of its financial values.
---
# ConnectApi.SubmitReturnOutputRepresentation

ID of the change order created for a return action, and a set of its financial values.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_base_output.htm "Base Order Management output class.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| changeBalances | [ConnectApi.​ChangeItem​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_change_item_output.htm "The financial changes resulting from a change to one or more OrderItemSummaries. Most of the values represent the deltas of the values on the associated OrderSummary. The sign of each value is the opposite of the corresponding value on a change order record. For example, a discount is a positive value here and a negative value on a change order record.") | Financial values resulting from the return. | 48.0 |
| changeOrderId | String | ID of the change order created for the returned order items and shipping charges. Use this change order to create a credit memo. | 48.0 |
| feeChangeOrderId | String | ID of the change order created by returning order items with associated return fees. Use this change order to create an invoice. | 57.0 |