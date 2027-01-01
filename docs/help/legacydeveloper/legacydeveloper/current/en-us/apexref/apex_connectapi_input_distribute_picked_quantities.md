---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d592846c3c41cd9f2c275fbac34c395190f2329fc4e6a8fd2f4b3dfda61a83d9
title: ConnectApi.DistributePickedQuantitiesInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_distribute_picked_quantities.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_distribute_picked_quantities.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: d99d4dd8c99a16dac5e95a519c1bc999061b413a64802eff5a2866337c20647a
description: Input representation to Distribute Picked Quantities
---
# ConnectApi.DistributePickedQuantitiesInputRepresentation

Input representation to Distribute Picked Quantities

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| distributeToOrders | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.DistributeToOrdersInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_distribute_to_orders.htm "Input representation of a single element within the Distribute To Orders list.")\> | List of orders that need quantities distributed. |  | 58.0 |
| optimization​Criteria | String | Criteria used for distributing picked quantities to orders. |  | 58.0 |
| quantities​PickedList | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ItemQuantityInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_item_quantity.htm "Representation for Item Quantity Input")\> | Quantities for each item picked. |  | 58.0 |