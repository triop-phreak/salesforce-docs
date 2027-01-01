---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf3e0ca03f77b59d82d234831fcf9aadeb6c37a346a4719df0fd7a03825af558
title: How Mapping Works When a Commercial Product Relies on another
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_mapping_between_items_that_rely_on_each_other.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_mapping_between_items_that_rely_on_each_other.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d05194ee8c1436a5375acf8092240d9204bd85054e6000200ef2d6dad40d3d7a
description: When a commercial product relies on another, you can map attribute and field values from both products to the technical product during decomposition.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# How Mapping Works When a Commercial Product Relies on another

When a commercial product relies on another, you can map attribute and field values from both products to the technical product during decomposition.

For example, let's say you have a Roaming commercial product that relies on a Voice commercial product. You can map it so that when the Roaming product decomposes, it passes on attribute values from the Voice product as well as itself.

The same relationship works for setting conditions for decomposition. Industries Order Management honors Relies On relationships when validating conditions.

Let's look at some examples of how this works. In this first example, two commercial products (Voice Product and Roaming) decompose to the Billing Item technical product.

In the catalog, Roaming is set to rely on Voice Product. When Roaming decomposes to Billing item, it can map its own attribute value (CostCode2 = 222) and also attribute values from Voice Product (CostCode1 = 111). It doesn't matter whether Voice product itself decomposes to Billing Item. Its attribute value is mapped, because Roaming relies on it.

![The catalog and order showing that attributes map from a product and the product it relies on](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_product_scope_images/om-relies-cat-att2.png)

In this slightly more complicated example, there are three commercial products. Only one product (Roaming) decomposes to TechProd01. But because Roaming relies on Voice, and Voice relies on Comms Package, you can map attribute or field values from any or all of those products. Industries OM checks all the Relies On relationships and honor the mapping for all of them.

![A chart showing how OM checks relies on status along the hierarchy.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_product_scope_images/om-relies-cat-att3.png)