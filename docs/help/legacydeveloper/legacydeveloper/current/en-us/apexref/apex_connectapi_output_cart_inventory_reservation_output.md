---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 82381fab9e1a693ea2681410924d5635e268aa55cf69879b3ca478dff734121f
title: ConnectApi.CartInventoryReservationOutputRepresentation (Pilot)
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cart_inventory_reservation_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_inventory_reservation_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74d34690e77468d72b29310c1481b504317fdacc879d4b4aaf146603cafdbaa5
description: Inventory Reservation
---
# ConnectApi.CartInventoryReservationOutputRepresentation (Pilot)

Inventory Reservation

![Note](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note.png)

#### Note

This feature is not generally available and is being piloted with certain Customers subject to additional terms and conditions. It is not part of your purchased Services. This feature is subject to change, may be discontinued with no notice at any time in Salesforce’s sole discretion, and Salesforce may never make this feature generally available. Make your purchase decisions only on the basis of generally available products and features. This feature is made available on an AS IS basis and use of this feature is at your sole risk.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errorCode | String | Error code for this reservation. | 58.0 |
| errorMessage | String | Error message for this reservation. | 58.0 |
| inventoryItem​Reservations | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​CartInventory​ItemReservation​OutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_inventory_item_reservation_output.htm "Inventory item reservation.")\> | Collection of inventory item reservations. | 58.0 |
| reservation​Identifier | String | Reservation identifier. | 58.0 |
| success | Boolean | Indicates whether the transaction was successful. | 58.0 |