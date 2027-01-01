---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d4dfac048d42399a6f3ea2b4c06fefdfe3121a4983ccf0f41480ca5d16a55c62
title: ConnectApi.FulfillmentGroupOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_fulfillment_group_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_fulfillment_group_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3df7576dca559f3cfc2397b5dcd62c00a79a48b5bd662c4cdf5232407db6d7d
description: Information about one FulfillmentOrder from a request to create fulfillment orders from multiple OrderDeliveryGroupSummaries. If the FulfillmentOrder was created, then its ID is returned. If it failed, then data from the input is returned so you can resubmit it.
---
# ConnectApi.FulfillmentGroupOutputRepresentation

Information about one FulfillmentOrder from a request to create fulfillment orders from multiple OrderDeliveryGroupSummaries. If the FulfillmentOrder was created, then its ID is returned. If it failed, then data from the input is returned so you can resubmit it.

Subclass of [ConnectApi.BaseOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_base_output.htm "Base Order Management output class.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| fulfilledFromLocationId | String | (Creation failed) The input FulfilledFromLocationId. | 50.0 |
| fulfillmentOrderId | String | The FulfillmentOrderId from the successfully created FulfillmentOrder. | 50.0 |
| fulfillmentType | String | (Creation failed) The input FulfillmentType. | 50.0 |
| orderDeliveryGroup​SummaryId | String | (Creation failed) The input OrderDeliveryGroupSummaryId. | 50.0 |
| orderItemSummaries | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​OrderItemSummary​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_item_summary_output.htm "Details of an OrderItemSummary from a failed FulfillmentOrder in a create multiple fulfillment orders request.")\> | (Creation failed) The input list of OrderItemSummaries. | 50.0 |
| orderSummaryId | String | (Creation failed) The input OrderSummaryId. | 50.0 |
| referenceId | String | The referenceId from the FulfillmentGroup input representation. Use this value to troubleshoot a failure. | 50.0 |