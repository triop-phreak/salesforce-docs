---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7eabe48e09217ef9a25dfc276012dcbcca88f03d2c028ce73c458d804e3f282b
title: Design and Eligibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_promotions_design_and_eligibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_promotions_design_and_eligibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 255ee8c7b30eae317a26c1a2d65560768209f9dae15c1160b8a47c8ebe335eeb
description: Review the following design and eligibility considerations before configuring promotions in Revenue Cloud.
products:
  - Revenue Cloud
release: "264"
---
# Design and Eligibility

Review the following design and eligibility considerations before configuring promotions in Revenue Cloud.

- You can't create promotions for usage-based products. If a usage-based product belongs to a category with promotions, users can see and apply the category promotions to the product.
- For subscription products, Revenue Cloud applies promotions for the entire subscription duration.
- Users can't apply promotions to products with derived pricing.
- If a product belongs to multiple categories, promotion evaluation randomly selects one category, which can produce inconsistent pricing. For example, the Antivirus product belongs to the Software and Security Software categories. Products in Software get a 10% discount, and products in Security Software get no discount. At run time, when a user adds Antivirus to a quote or order, Revenue Cloud applies either a 10% discount or no discount.
- Category-level promotions may not appear in the Quote Line Item side panel if the promotion is defined at a deeper (nth-level) hierarchy. Additionally, the selling model has no effect on category promotions — once a category promotion is defined with a specific selling model at setup time, it applies to all products in that category regardless of each product's actual selling model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The promotion applied date is the system date when the promotion is applied—by pricing for automatic promotions, or by a user for manual promotions. It isn't derived from the quote line item (QLI) dates or the quote date.