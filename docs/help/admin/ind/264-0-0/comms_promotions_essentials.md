---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b661989a307f2f06b7c70486890d361fd283645d18fe69e1e504e3c6dbb70276
title: Key Terms in Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_promotions_essentials.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_promotions_essentials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c9ab317c7f50a4e9bdd2b4638ea6412be1aaee7bd6c6ee2201c78719804bb62
description: Browse through this collection of terms, key objects, and key concepts. This collection is designed to give Salesforce admins, sales reps, and developers a clear and consistent understanding of promotions concepts and helps them navigate the Promotions in Revenue Cloud for Communications landscape.
products:
  - Communications
release: "264"
---
# Key Terms in Promotions

Browse through this collection of terms, key objects, and key concepts. This collection is designed to give Salesforce admins, sales reps, and developers a clear and consistent understanding of promotions concepts and helps them navigate the Promotions in Revenue Cloud for Communications landscape.

Product-Based Promotion

Applies a discount that is specifically tied to one or more individual products, based on the product selling model.

Category-Based Promotion

Applies a discount or offer to all products within a specific category. It simplifies the process by allowing a single promotion to be applied to a group of related items, rather than requiring individual promotions for each product. For example, a promotion offering 20% off all laptop accessories. This discount is automatically applied to any product that's been added under the "Laptop Accessories" category, such as a mouse and keyboard.

Bundle Product Promotion

Provides a discount on a root product, child product, or both. The promotions specified for child products are available only when they are added as a part of the bundle.

For example, a sales rep adds a Quad Play Bundle to a customer's order with a 10% discount on the root product. The system has a promotion linked to this specific bundle: Buy a Quad Play bundle, get 10% off on a router. When the rep adds a router, the system applies the 10% discount to the router, without any manual effort from the sales rep.

Automatic Promotion

The system applies these promotions without any action required by the sales reps. They are designed to streamline the sales process.

Manual Promotion

It's a discount that a sales rep must actively apply. It can be applied only if it’s associated with an active coupon code. These promotions often serve as a tool for sales reps to close a deal or are used to target campaigns to specific customer segments. For example, a sales rep at a retail store has access to an In-Store Exclusive 15% discount in their system. The rep can use this at their discretion to persuade a customer to buy a laptop.

Stacked Promotions

When multiple promotions are applied to a product, all the promotions are calculated independently and then aggregated. For example, see [Evaluation Method: Stacked Promotion](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_evaluate_business_req_line.htm&language=en_US).

First Eligible Promotion

When multiple promotions are applied to a product, the first eligible promotion based on promotion priority is applied. For example, see [Evaluation Method: First Eligible Promotion](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_evaluate_business_req_line.htm&language=en_US).

Pricing Source

The source of pricing to use during amendment and renewal of an asset. Types of pricing sources:

- List Price - Standard or base price for a product.
- Last Transaction Price - Final price of the last transaction that’s applied to the asset.

#### See Also

- [Revenue Cloud Glossary](https://help.salesforce.com/s/articleView?id=ind.revenue_impl_glossary.htm&language=en_US)