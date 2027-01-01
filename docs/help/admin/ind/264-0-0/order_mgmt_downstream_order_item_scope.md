---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b4709182ce5374cdfa927f19621c49d232c3ef61cbcf959e4018b8028dd43c0
title: Downstream Order Item Scope
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_downstream_order_item_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_downstream_order_item_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3acd61c829b4206d00bbb725fb747bc3014a21c6d3b19e415a129216c7724f60
description: Setting the Scope for a technical product to Downstream Order Item results in no merge of a technical product.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Downstream Order Item Scope

Setting the Scope for a technical product to Downstream Order Item results in no merge of a technical product.

The following example shows how the catalog is set up, and then how the order is decomposed.

**Catalog**

![A diagram showing the catalog hierarchy. The Offer commercial product decomposes to the Billing Spec technical product. The Voice, Roaming, and Voicemail commercial items decompose to the Billing technical product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_product_scope_images/om_downstream_order_item_scope_cat.png)

**Order**

![A graph showing how an actual order is decomposed. Each commercial item decomposes to a separate instance of the technical product. Offer decomposes to Billing Spec. And Voice, Roaming, and Voicemail each decompose into a separate instance of Billing Item.'s](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_product_scope_images/om_downstream_order_item_scope_order.png)