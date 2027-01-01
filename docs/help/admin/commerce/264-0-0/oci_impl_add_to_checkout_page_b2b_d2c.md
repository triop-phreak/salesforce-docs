---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de6aeda7014d17568b9f558960266467bce8ca4478678ceabeb0bbc0fc7322a4
title: Add the Inventory Reservation Component to the Checkout Page (Deprecated)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_add_to_checkout_page_b2b_d2c.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_add_to_checkout_page_b2b_d2c.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ce2ac0372e8f0ad88bbe1ac6019778015553b0230c51a6eec27cbf8bb9db072
description: The Checkout Inventory Reservation component was deprecated in Summer ‘25. This component is no longer available in Experience Builder for new implementations. If you have an existing inventory reservation flow that uses this component before Summer ‘25, the component functions as designed. If you remove the component from the Checkout page, you won’t be able to re-add it.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Add the Inventory Reservation Component to the Checkout Page (Deprecated)

The Checkout Inventory Reservation component was deprecated in Summer ‘25. This component is no longer available in Experience Builder for new implementations. If you have an existing inventory reservation flow that uses this component before Summer ‘25, the component functions as designed. If you remove the component from the Checkout page, you won’t be able to re-add it.

The new streamlined place order flow creates inventory reservations automatically during the checkout process.

- For new stores created after Summer ‘25, the streamlined place order flow handles inventory reservations automatically. See [Streamlined Place Order](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-streamlined-place-order.html).
- For existing stores that haven’t upgraded past Summer ‘25, enable the new place order flow. See [Streamlined Place Order](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-streamlined-place-order.html).
- To show inventory information to customers, you can still develop customizations on top of the place order flow with Salesforce Omnichannel APIs. See [Salesforce Omnichannel Inventory Resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_omnichannel_inventory_resources.htm).