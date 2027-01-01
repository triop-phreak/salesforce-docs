---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7e9bb019edc09bd18d14077b4f54bde168aebfca3e47b260766606042c6e163
title: Data API Endpoints for Updating Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_2_w6833203_ocapi_order_update_endpoints_as.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_2_w6833203_ocapi_order_update_endpoints_as.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e90ac5cb7a24f3aea86034b36da293e106f1d5b0f7387fe1b67c2e83cd5de683
description: You can now use Data API endpoints to update orders in server-to-server use cases, such as when an order management system or payment provider initiates a change.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Data API Endpoints for Updating Orders

You can now use Data API endpoints to update orders in server-to-server use cases, such as when an order management system or payment provider initiates a change.

Use new PUT commands to update the different types of order statuses.

- `PUT /sites/_{site_id}_/orders/_{order_no}_/confirmation_status`
- `PUT /sites/_{site_id}_/orders/_{order_no}_/export_status`
- `PUT /sites/_{site_id}_/orders/_{order_no}_/external_status`
- `PUT /sites/_{site_id}_/orders/_{order_no}_/payment_status`
- `PUT /sites/_{site_id}_/orders/_{order_no}_/shipping_status`
- `PUT /sites/_{site_id}_/orders/_{order_no}_/status`

Use a new PUT command to update an order’s shipping address.

- `PUT /sites/_{site_id}_/orders/_{order_no}_/shipments/_{shipment_id}_/shipping_address`

Use new PATCH commands to update order and payment attributes.

- `PATCH /sites/_{site_id}_/orders/_{order_no}_`
- `PATCH /sites/_{site_id}_/orders/_{order_no}_/payment_instruments/_{payment_instrument_id}_`
- `PATCH /sites/_{site_id}_/orders/_{order_no}_/payment_instruments/_{payment_instrument_id}_/transaction`

#### See Also

- [OCAPI 20.2 diff since 19.10](https://documentation.demandware.com/DOC3/index.jsp?topic=%2Fcom.demandware.dochelp%2FOCAPI%2Fcurrent%2Fv20_2_diff_since_v19_10.html&cp=0_12_1_0)
- [OCAPI 20.2 Usage](https://documentation.demandware.com/DOC3/index.jsp?topic=%2Fcom.demandware.dochelp%2FOCAPI%2Fcurrent%2Fusage%2FOpenCommerceAPI.html&cp=0_12)