---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 37bcbeb35fbc68fa532a1b1f52d33588e37b007bef4ff8b2c8ad2851acc53f05
title: ConnectApi.SubmitCancelOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_submit_cancel_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_submit_cancel_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a79e1c13dfa034aa28d9b49339613d8cfe0d6c27e341c35e3b8f4146330cb7a
description: ID of the change order created for a cancel action, and a set of its financial values.
---
# ConnectApi.SubmitCancelOutputRepresentation

ID of the change order created for a cancel action, and a set of its financial values.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_base_output.htm "Base Order Management output class.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| changeBalances | [ConnectApi.​ChangeItem​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_change_item_output.htm "The financial changes resulting from a change to one or more OrderItemSummaries. Most of the values represent the deltas of the values on the associated OrderSummary. The sign of each value is the opposite of the corresponding value on a change order record. For example, a discount is a positive value here and a negative value on a change order record.") | Financial values resulting from the cancel. | 48.0 |
| changeOrderId | String | ID of the change order created for the canceled order items and shipping charges. Use this change order to create a credit memo. | 48.0 |
| feeChangeOrderId | String | ID of the change order created by canceling order items with associated cancel fees. Use this change order to create an invoice. | 57.0 |