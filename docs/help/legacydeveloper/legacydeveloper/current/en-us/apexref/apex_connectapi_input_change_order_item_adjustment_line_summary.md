---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b3044d4d897e4ab23eb9f36d38bdb5d7e39d778607c0e2be6f52394e2773e6c7
title: ConnectApi.ChangeOrderItemAdjustmentLineSummaryInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_change_order_item_adjustment_line_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_change_order_item_adjustment_line_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6d9176a62b6d23324898c94ae62bd5bc795eaf852426db82d289f4b53d29374
description: A change to an order item adjustment line summary.
---
# ConnectApi.ChangeOrderItemAdjustmentLineSummaryInputRepresentation

A change to an order item adjustment line summary.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| changeType | String | Whether a new order item adjustment line summary is being created or an existing summary is being updated. Valid values are New or Update. | Required | 66.0 |
| orderItemAdjustmentLineSummary | [SObject](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_sobject.htm#apex_methods_system_sobject "Contains methods for the sObject data type.") | The order item adjustment line summary sObject representation that contains the changes for the Order Item Adjustment Line Summary entity. | Required | 66.0 |
| referenceId | String | The unique reference ID for this adjustment line summary. This field is valid only if the Change Type value is New. | Optional | 66.0 |