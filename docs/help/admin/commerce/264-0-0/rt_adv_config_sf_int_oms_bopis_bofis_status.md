---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ecc20dcc05630be9cca1feb324c93ce6889935bd2edc4526219b6d89b8dc79c
title: BOPIS and BOFIS Status Updates to Salesforce Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_sf_int_oms_bopis_bofis_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_sf_int_oms_bopis_bofis_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b44b7a377dce0b9bdc9ca120d295dcc99a0ffd124c9bbb9c2480ec8ab2f4cc99
description: Point of Sale updates Salesforce Order Management fulfillment orders as associates pack, deliver, and ship orders. BOFIS shipping needs extra setup.
products:
  - Commerce
release: "264"
---
# BOPIS and BOFIS Status Updates to Salesforce Order Management

Point of Sale updates Salesforce Order Management fulfillment orders as associates pack, deliver, and ship orders. BOFIS shipping needs extra setup.

Point of Sale imports fulfillment orders from Salesforce Order Management as buy online, pick up in store (BOPIS) orders or buy online, fulfill in store (BOFIS) orders. As associates work an order, Point of Sale sends requests to update the fulfillment order in Salesforce Order Management. You configure the statuses that Point of Sale sends in OMS Config.

## BOPIS Order Status Flow

A BOPIS order moves from Ready to Pack to Delivered. When an associate packs the order, Point of Sale updates the fulfillment order to the Pack Complete status. For the Delivered status, Point of Sale creates a shipment with the `STORE_PICKUP` provider. Point of Sale then updates the fulfillment order status to Fulfilled.

  
| Status | Request | Request Body |
| --- | --- | --- |
| Pack | `PATCH /services/data/v66.0/sobjects/FulfillmentOrder/{fulfillment-order-id}` | `{"Status": "pickpack"}` |
| Delivered (update shipment) | `POST /services/data/v66.0/sobjects/Shipment` | `{"FulfillmentOrderId": "{fulfillment-order-id}", "ShipToName": "{name}", "Provider": "STORE_PICKUP"}` |
| Delivered (update status) | `PATCH /services/data/v66.0/sobjects/FulfillmentOrder/{fulfillment-order-id}` | `{"Status": "Fulfilled"}` |

## BOFIS Order Status Flow

A BOFIS order moves from Ready to Pack to Shipped. The Pack update matches the BOPIS flow. When the order ships, Point of Sale creates a shipment. Unlike the BOPIS flow, the BOFIS flow doesn't send a request to update the fulfillment order status. Instead, Point of Sale updates the `Quantity_Fulfilled__c` custom field on the fulfillment order line item and creates a `Fulfillment_Status_Change__e` event.

  
| Status | Request | Request Body |
| --- | --- | --- |
| Pack | `PATCH /services/data/v66.0/sobjects/FulfillmentOrder/{fulfillment-order-id}` | `{"Status": "pickpack"}` |
| Shipped (update shipment) | `POST /services/data/v66.0/sobjects/Shipment` | `{"FulfillmentOrderId": "{fulfillment-order-id}", "ShipToName": "{name}"}` |
| Shipped (update line item) | `PATCH /services/data/v52.0/sobjects/FulfillmentOrderLineItem/{line-item-id}` | `{"Quantity_Fulfilled__c": 1}` |
| Shipped (create event) | `POST /services/data/v52.0/sobjects/Fulfillment_Status_Change__e` | `{"FulfillmentOrderId__c": "{fulfillment-order-id}"}` |

## Salesforce Order Management Setup for Shipped BOFIS Orders

Before associates ship BOFIS orders, add these components to Salesforce Order Management.

- A custom field named `Quantity_Fulfilled__c` on the FulfillmentOrderLineItem object
- An event named `Fulfillment_Status_Change__e`

For the OMS Config settings, see [Set Up BOPIS and BOFIS Order Import from Salesforce Order Management](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_sf_int_oms_bopis_bofis_setup.htm&release=264.0.0&type=5 "Import BOPIS and BOFIS fulfillment orders into Point of Sale. Turn on the OMS job, configure BOPIS in OMS Config, and map locations to your stores.").