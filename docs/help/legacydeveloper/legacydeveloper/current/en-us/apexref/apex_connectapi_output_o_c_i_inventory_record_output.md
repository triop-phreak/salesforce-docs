---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 020dfeb03100f23ff0984c569542b14263f46b8f66eb26d664d1aff781c7df8c
title: ConnectApi.OCIInventoryRecordOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_o_c_i_inventory_record_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_inventory_record_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a27d56d218d024cab687944f7ca745fa54911dd480a4ac2e86e94f6a5962c84
description: Inventory availability data for a product.
---
# ConnectApi.OCIInventoryRecordOutputRepresentation

Inventory availability data for a product.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| availableToFulfill | Double | The Available To Fulfill quantity. | 51.0 |
| availableToOrder | Double | The Available To Order quantity. | 51.0 |
| effectiveDate | Datetime | The effective date of the inventory. Indicates if the SKU exists in the inventory. | 51.0 |
| exists | Boolean | Indicates if the SKU exists in the inventory. | 62.0 |
| futures | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​OCIFutureInventory​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_future_inventory_output.htm "An expected future inventory restock.")\> | A list of any expected future inventory restocks. | 51.0 |
| onHand | Double | The On Hand quantity. | 51.0 |
| reserved | Double | The Reserved quantity. | 51.0 |
| safetyStockCount | Double | The Safety Stock Count. | 51.0 |
| stockKeepingUnit | String | The SKU of the product. | 51.0 |