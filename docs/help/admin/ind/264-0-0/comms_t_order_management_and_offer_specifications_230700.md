---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6375c0ec98dcea0201e4c622b4f5777d79739a373ef48cf477215454fa76b424
title: Order Management and Offer Specifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_management_and_offer_specifications_230700.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_and_offer_specifications_230700.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4121beaaf3ddcfcb1e41da70c360a6497bfd19c7e8ec76081d2748203c21d9f1
description: Starting with Summer '21, you can specify an offer independently from the products that it contains. You model an offer in the catalog to contain products, and when an order is submitted with the offer, Industries Order Management decomposes those products and orchestrates the resulting tasks.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Management and Offer Specifications

Starting with Summer '21, you can specify an offer independently from the products that it contains. You model an offer in the catalog to contain products, and when an order is submitted with the offer, Industries Order Management decomposes those products and orchestrates the resulting tasks.

For information about creating and working with offer specifications, see: [Offer Specification in EPC](https://help.salesforce.com/s/articleview?id=ind.comms_offer_specification_in_epc.htm)

When an order with an offer is submitted, OM decomposes the offer and underlying products into technical products, and then continues with orchestration. That is, everything works just as it would if the order contained each product on its own.

There are two important things to know about how Order Management handles offer specifications:

- Don't worry if a product within an offer doesn't appear as an order line item. As long as the offer is configured to include a product, then Order Management knows that it's there, and handles it appropriately. Just make sure that any products within an offer are configured as usual.
- Behind the scenes, Order Management handles offer specifications as if they're products themselves that contain child products. So you could, if you wanted to, configure offers themselves to be decomposed and orchestrated. But you don't need to, since all the included products are handled individually.