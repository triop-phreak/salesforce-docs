---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 674dd8fdd25232276b31bb905e0a92cf1fbd2a6e55d3e89313d6af28d9ded7eb
title: ConnectApi.PreviewReturnOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_preview_return_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_preview_return_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62078f6e1f69092eb174d480f9f8e74381853ed7e5ce76c6a7bed7a6227db51d
description: Expected financial values for a proposed return action.
---
# ConnectApi.PreviewReturnOutputRepresentation

Expected financial values for a proposed return action.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_base_output.htm "Base Order Management output class.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| changeBalances | [ConnectApi.​ChangeItem​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_change_item_output.htm "The financial changes resulting from a change to one or more OrderItemSummaries. Most of the values represent the deltas of the values on the associated OrderSummary. The sign of each value is the opposite of the corresponding value on a change order record. For example, a discount is a positive value here and a negative value on a change order record.") | Expected financial values for the proposed return action. | 48.0 |
| orderSummaryId | String | ID of the OrderSummary. | 48.0 |