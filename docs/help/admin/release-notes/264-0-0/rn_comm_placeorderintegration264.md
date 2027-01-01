---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27c7e8fa83cf35d6045956498a119e2cc22f2141cac20ae5c76a85bb878688e2
title: Update Stores Prior to Summer '25 That Use Place Order Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comm_placeorderintegration264.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_placeorderintegration264.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 474a99ff0f672105a323cd0b9e928442c1f74fdb2d608806cf0c8c4fffdb8fe0
description: If you have a B2B store that was created before Summer '25 that uses Place Order orchestration, it's excluded from the Order Ingestion job—a background process in which Checkouts and carts become orders. The Order Ingestion job now skips carts and checkout sessions from B2B stores that still use Place Order orchestration from before Summer '25.
products:
  - Cross Cloud
release: "264"
---
# Update Stores Prior to Summer '25 That Use Place Order Orchestration

If you have a B2B store that was created before Summer '25 that uses Place Order orchestration, it's excluded from the Order Ingestion job—a background process in which Checkouts and carts become orders. The Order Ingestion job now skips carts and checkout sessions from B2B stores that still use Place Order orchestration from before Summer '25.

**Where:** This change applies to B2B Commerce.

#### See Also

- [_B2B Commerce Developer Guide_: API Comparison](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-checkout-place-order-api-comparison.html)
- [_B2B Commerce Developer Guide_: Streamlined Place Order](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-streamlined-place-order.html)