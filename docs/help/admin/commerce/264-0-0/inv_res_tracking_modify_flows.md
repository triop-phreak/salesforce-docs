---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3335189535a4ea0b7d5b86d1f6b6a59351295ff1dced41bdb347c9117eaf943a
title: Modify Order Management Flows to Include Reservation Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/inv_res_tracking_modify_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.inv_res_tracking_modify_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1368b24eb7b305b8d24b00cd4f038fc710bab6e7f29aa0e905b9e6815aa3c2f
description: The Salesforce Omnichannel Inventory flows perform routing, cancellation, and fulfillment, which are all transactions available in the reservation lifecycle after a reservation has been created. Add the reservation ID to each flow as needed.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Modify Order Management Flows to Include Reservation Tracking

The Salesforce Omnichannel Inventory flows perform routing, cancellation, and fulfillment, which are all transactions available in the reservation lifecycle after a reservation has been created. Add the reservation ID to each flow as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.inv_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

 
| Flow Action | Description |
| --- | --- |
| Get Inventory Availability | Get inventory availability for one or more products at one or more inventory locations or location groups. |
| Transfer a Reservation | Transfer one or more inventory reservations between locations or location groups and update inventory availability at the locations or location groups. |
| Fulfill a Reservation | Fulfill one or more inventory reservations at a location and update inventory availability at the location. |
| Release a Reservation | Release one or more inventory reservations at a location and update inventory availability at the location or location group. |

#### See Also

- [Reservation Tracking in Omnichannel Inventory](https://help.salesforce.com/s/articleView?id=commerce.inv_track_reservation.htm&release=264.0.0&type=5 "Reservation tracking simplifies the process of monitoring all reservation-related activities, from the moment that inventory is placed in a cart through fulfillment or cancellation. Each reservation has a unique ID that’s used to track actions associated with the reservation as it progresses through the fulfillment process.")