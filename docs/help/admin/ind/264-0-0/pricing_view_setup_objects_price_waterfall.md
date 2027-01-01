---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebe6f12f4ab353b53d36f7a4a9d285d85d9a74c1bac300e0548c24b273e2ee64
title: Understand the Setup Objects Used for Price Waterfall
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_view_setup_objects_price_waterfall.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_view_setup_objects_price_waterfall.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1233badd8b5f43ddfe7db82f39b26fd1614ae4d17cad014d4bac536c1675d20
description: Price Waterfall uses setup objects to capture logs for how a pricing procedure ran, making it easy for your users to explain and check pricing calculations at each step. For example, pricing analysts can check the number of discounts applied at various tiers while calculating volume discounts.
products:
  - Revenue Cloud
release: "264"
---
# Understand the Setup Objects Used for Price Waterfall

Price Waterfall uses setup objects to capture logs for how a pricing procedure ran, making it easy for your users to explain and check pricing calculations at each step. For example, pricing analysts can check the number of discounts applied at various tiers while calculating volume discounts.

Salesforce Pricing has predefined Price Waterfall objects.

Pricing Waterfall Subtype Definition

Defines the types of applications by using the Price Waterfall component.

Pricing Waterfall Business Process Type Definition

Defines the types of business processes that are applied to the pricing procedure.

Pricing Waterfall Explainability Action Definition

Defines where the metadata of your pricing procedure is stored.

Pricing Waterfall Explainability Action Version

Defines and stores versions of the explainability actions used by pricing procedures.

To view the pricing waterfall setup objects, from Setup, in the Quick Find box, search and select **Decision Explainer**. The Price Waterfall setup objects are visible with the associated Decision Explainer objects.