---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 85689c15551089a5714760558b507bbfe32e9408c0d447562cfecfa9617a2427
title: ConnectApi.ChangeOrderDeliveryGroupSummaryInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_change_order_delivery_group_summary.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_change_order_delivery_group_summary.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc3502ffafae334a46ac950fea62e59df04262dc3ac94bde0773e024989077fa
description: A change to an order delivery group summary.
---
# ConnectApi.ChangeOrderDeliveryGroupSummaryInputRepresentation

A change to an order delivery group summary.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| changeType | String | Whether a new order delivery group summary is being created or an existing summary is being updated. Valid values are New or Update. | Required | 66.0 |
| orderDeliveryGroupSummary | [SObject](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_sobject.htm#apex_methods_system_sobject "Contains methods for the sObject data type.") | The order delivery group summary sObject representation that contains the changes for the Order Delivery Group Summary entity. | Required | 66.0 |
| referenceId | String | The unique reference ID for this order delivery group summary. This field is valid only if the Change Type value is New. | Optional | 66.0 |