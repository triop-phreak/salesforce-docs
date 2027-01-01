---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 43c7077ede959fb4eed2e6219ae492cac4f24c23b030a23b8aea4db378e95684
title: ConnectApi.PreviewChangeOrderSummaryOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_preview_change_order_summary_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_preview_change_order_summary_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13e4d49d5ee9c8e31dc79b91da297b249c3e07b4d0ae79f05bad0ed14ef3d4d2
description: Expected financial values for a proposed change order summary action.
---
# ConnectApi.PreviewChangeOrderSummaryOutputRepresentation

Expected financial values for a proposed change order summary action.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_base_output.htm "Base Order Management output class.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| changeBalances | [ConnectApi.​ChangeItem​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_change_item_output.htm "The financial changes resulting from a change to one or more OrderItemSummaries. Most of the values represent the deltas of the values on the associated OrderSummary. The sign of each value is the opposite of the corresponding value on a change order record. For example, a discount is a positive value here and a negative value on a change order record.") | The expected financial values for the proposed change Order Summary action. | 66.0 |
| orderSummaryId | String | The ID of the OrderSummary. | 66.0 |