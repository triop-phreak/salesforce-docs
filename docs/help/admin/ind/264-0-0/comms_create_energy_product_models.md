---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 526d406474a97364013854c3a51c4330b3cc526827e758479fc288ddc8a6df06
title: Create Energy Product Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_energy_product_models.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_energy_product_models.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd4aa67ecf832ad6f8926dd6d8744781ab6520dd3d9fbce2305420ac796a1129
description: Energy products typically consist of an offer with multiple cost components. These are modeled as a parent product with multiple child products in a bundle. In an Order, these child products appear as line items in the Cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Energy Product Models

Energy products typically consist of an offer with multiple cost components. These are modeled as a parent product with multiple child products in a bundle. In an Order, these child products appear as line items in the Cart.

Some child products are physical devices such as boilers or solar panels, services such as energy usage optimization, or standing charges such as tariffs. However, most are unit rates for consumption of electricity, gas, and other commodities.

Large commercial customers can have different unit rates for the same commodity. For example, electricity rates can be different for peak and off-peak hours, different seasons, and different levels of consumption. Each rate is modeled as a separate child product in the same bundle. (For multi-site customers in which different rates apply to different sites, advanced rules remove non-applicable rates for each site.)

Usage pricing applies to unit rates, and to standing charges for easier calculation of totals. You can forecast usage based on historical consumption or industry-based estimates, giving your customer an estimate of cost and the provider an estimate of revenue. Usage pricing can be combined with attribute pricing or cost and margin.

Energy & Utilities Cloud product catalogs often map to product catalogs in third-party billing, pricing, and other systems. It is important to keep these product catalogs aligned.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Electricity for Residential Customers

Monique works at Lightning Energy and has been asked to create a product bundle that is available to residential customers needing only electricity. It consists of a Fixed Energy parent product and two child products: Standing Charges and Unit Rate. The Usage Price Total for the Unit Rate is a forecast based on an estimate of the electricity usage.

To create these products, Monique must create Picklists, Attribute Categories, Attributes, Object Types, Product Specifications, and finally, the product bundle that brings everything together. Subsequent topics continue Monique's example and describe these tasks in more detail.

Here is how the Fixed Energy parent product bundle looks in the Cart:

![Expand arrow for a product bundle in the Cart with an energy product example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/fixedenergycart.png)

## What's Next

When you are ready to create energy product bundles, see [Plan Your Product Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_overview_of_product_creation_in_product_designer.htm&release=264.0.0&type=5 "With EPC, you can create an offering to sell to customers, such as an iPhone 11. Before creating an offering, you must create other entities, such as object types, attributes, and product specifications. You can then create bundled offerings and set pricing.").

## See Also

- [Usage-Based Pricing for Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_enable_usage_pricing_for_industries_cpq.htm&release=264.0.0&type=5 "Before you start using the Multi-Site Quote and Order Capture feature, you must enable usage pricing.")
- [Multi-Site Quote and Order Capture for Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_multi_site_quote_and_order_capture.htm&release=264.0.0&type=5 "Communications & Media Energy & Utilities businesses can have thousands of locations, service accounts, or subscribers for which to create quotes or orders. Salesforce provides a solution to group individual locations, service accounts, or subscribers and to apply the same product configuration to each group member.")