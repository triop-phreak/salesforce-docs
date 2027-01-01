---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b9d3a6780012434ea39cddab09e5ded7095709fcd343759753ab6da6a7e202ee
title: ConnectApi.ChangeOrderAdjustmentGroupSummaryInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_change_order_adjustment_group_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_change_order_adjustment_group_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b831535fa2216623c2767d7d6b2e0640c2588de4e1ace35c894ccc54f34f7aa
description: A change to an order adjustment group summary.
---
# ConnectApi.ChangeOrderAdjustmentGroupSummaryInputRepresentation

A change to an order adjustment group summary.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| changeType | String | Whether a new order adjustment group summary is being created or an existing summary is being updated. Valid values are New or Update. | Required | 66.0 |
| orderAdjustmentGroupSummary | [SObject](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_sobject.htm#apex_methods_system_sobject "Contains methods for the sObject data type.") | The order adjustment group summary sObject representation that contains the changes for the Order Adjustment Group Summary entity. | Required | 66.0 |
| referenceId | String | The unique reference ID for this order adjustment group summary. This field is valid only if the Change Type value is New. | Optional | 66.0 |