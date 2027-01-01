---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d5334538ce2b673f60d4cacba657b57506c09b943e09dde66c46fb8acf0ee53
title: Complete Fulfillment Tasks Without Switching Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_srvcs_fulfillment_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_fulfillment_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b69e8855d835755a3f2b8fead4a8f308b34761ffc6f69f28e5c1e606e597e63c
description: View all fulfillment orders and return order line items with quick action buttons directly on the service request page. Add assets, allocate inventory, view reservation details, and mark items as shipped or delivered, all without switching pages. This component cuts fulfillment clicks by approximately 50%.
products:
  - Cross Cloud
release: "264"
---
# Complete Fulfillment Tasks Without Switching Pages

View all fulfillment orders and return order line items with quick action buttons directly on the service request page. Add assets, allocate inventory, view reservation details, and mark items as shipped or delivered, all without switching pages. This component cuts fulfillment clicks by approximately 50%.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with the IT Service add-on.

**Why:** Previously, fulfillment workflows required navigating between service requests, fulfillment orders, fulfillment order line items, product transfers, and work orders. This navigation to complete basic tasks increased cognitive load and extended fulfillment time. The component consolidates fulfillment actions. It shows all line item details on one page, including product, quantity, reservation status, expiry date, asset serial numbers, and related product transfer or product request information. You run inline actions such as **Reserve Inventory**, **Add Asset**, **Allocate Inventory**, **Ready for Shipment**, **Items Ready for Pickup**, **Mark Delivered**, **Mark Sent**, and **Mark Received** without going to separate fulfillment or return order pages. The component resolves the context automatically: on a fulfillment order page it shows the current record, and on a service request page it shows the related fulfillment order based on your configured fulfillment location. Action buttons use the same validation logic as native fulfillment order buttons, ensuring consistent status updates and inventory transactions.