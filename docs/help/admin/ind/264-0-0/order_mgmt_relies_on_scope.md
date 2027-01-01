---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f98a885511ec77e6a71b8b373a3c2b9e92bb36dbab704e9fb36711fd371a4e1f
title: Relies On Scope
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_relies_on_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_relies_on_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6af5e8c80a18548d9386d85360df730f136ef5da8755fd9448318056b63cd634
description: Setting the scope to Relies On results in a single technical product for all commercial items that rely on each other.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Relies On Scope

Setting the scope to Relies On results in a single technical product for all commercial items that rely on each other.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note If you don't see the Relies On value in the Scope picklist, then you must add it to the Scope field in the Product2 object. [See Adding Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US)

The Relies On scope allows you to make bundles containing commercial products that aren't in the same parent-child hierarchy.

Consider that you have two commercial products that don't have a parent-child relationship, or even exist in the same parent-child tree. They're completely independent. Let's say that each of the commercial products is configured to decompose to a Billing technical product.

The Relies On scope allows you to say, "consider these products as part of a bundle, even though they're not in the same hierarchy. If they're in the same order, then decompose them to one technical product." Unlike Account scope or Order scope, you're able to relate individual commercial products together without affecting what happens with other bundles.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note The Relies On scope works between commercial products and technical products. It doesn't work between technical products and other technical products. That is, it's not useful for multi-level decomposition beyond the first level.

## Example of Relies On scope with a simple setup

In the following example, the catalog is set up with two independent commercial products that each have a decomposition relationship (or DR) to Activation spec. Activation spec has the scope Relies On. Without using the Relies On scope, this scenario would result in two Activation Spec technical products.

**Catalog**

![Catalog setup with two independent commercial items, each with a decomposition relationship to the Activation Spec technical product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_product_scope_images/om-relies-simple-cat.png)

When creating the order, the operator sets the Roaming service to rely on the Voice service (remember that the Activation Spec already has the Relies On scope in the catalog). The result is that the two commercial products decompose to a single Activation Spec.

**Order**

![The resulting order. The Roaming Service product relies on the Voice Service, resulting in a single instance of the Activation Spec.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_product_scope_images/om-relies-simple-order.png)

## Further Examples of Relies On Scope

Let's look at several different orders all based on a given catalog setup. This catalog setup has four commercial products that each have a decomposition relationship with the same technical product (imaginatively called TechProd01). That technical product has the Relies On scope.

Here's what the catalog looks like:![The catalog set up with four independent commercial products, each with its own decomposition relationship to TechProd01.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_product_scope_images/om-relies-4-item-cat.png)

Here's how an order would look if the operator entering the order has CommProd04 relying on CommProd03, which relies on CommProd02, and so on. Because they all rely on each other, they only decompose to a single instance of TechProd01.

![Each commercial product relies on another, except one, which is being relied on. The result is a single instance of the technical product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_product_scope_images/om-relies-chain.png)

Now imagine that one of the commercial products relies on two of the other ones. What happens in that case? Again, each commercial product relies on, or is relied on, by another. Since TechProd01 has the Relies On scope, the commercial products decompose to a single instance of TechProd01.![An image showing that CommProd02 relies on both CommProd01 and CommProd03. The result is a single instance of TechProd01.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_product_scope_images/om-relies-fork.png)

Now, let's look at a loop. In this case, each commercial product relies on another one. The result probably seems familiar by now. Once again, there's one instance of TechProd01.![An image showing all commercial products relying on another one, and decomposing to a single instance of the technical product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_product_scope_images/om-relies-loop.png)

Finally, let's see what happens when a commercial item relies on another one within a hierarchy of its own. Note that although Mobile Access and SIM are in the same hierarchy, they each decompose to their own instances of Activation Spec. That's because SIM and 10 GB Data don't have a Relies On relationship.![A view of the decomposition when 10 GB Data relies on Mobile access, but not on SIM. The result is that SIM decomposes to a second instance the technical product Activation Spec](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_product_scope_images/om-relies-split.png)