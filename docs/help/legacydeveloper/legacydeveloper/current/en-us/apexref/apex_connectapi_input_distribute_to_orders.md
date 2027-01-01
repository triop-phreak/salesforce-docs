---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e34d34bea383dbc29bd059a7f6e4ad4420cf6727c041018e1f50910cc278e177
title: ConnectApi.DistributeToOrdersInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_distribute_to_orders.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_distribute_to_orders.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e7a34325deadcd14589ad10a7b9af6c8c1db2c620cb3f38903749e247b45b31
description: Input representation of a single element within the Distribute To Orders list.
---
# ConnectApi.DistributeToOrdersInputRepresentation

Input representation of a single element within the Distribute To Orders list.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| externalOrderId | String | ID of the external order. | Required | 58.0 |
| itemQuantities | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ItemQuantityInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_item_quantity.htm "Representation for Item Quantity Input")\> | List of order item quantities. | Required | 58.0 |