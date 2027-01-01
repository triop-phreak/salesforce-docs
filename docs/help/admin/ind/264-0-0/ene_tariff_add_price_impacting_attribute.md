---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 822b0cb29f0b23612f3e92ff80c64d838d8ef506bb605d99ecc61d384033e390
title: Add a New Price-Impacting Attribute
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_tariff_add_price_impacting_attribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_tariff_add_price_impacting_attribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 601bb44fc64be02d76c2260fdf1e178e97f505781590dda8bb6be2c43eb1e168
description: Add a new attribute, such as Load Profile, that can filter and impact pricing on the user interface.
products:
  - Energy and Utilities
release: "264"
---
# Add a New Price-Impacting Attribute

Add a new attribute, such as Load Profile, that can filter and impact pricing on the user interface.

1. From the **App Launcher**, search for and select **Product Catalog Management**.
2. Go to the **Home** page.
3. Create a new **Attribute** as per RLM PCM guidelines.
4. Create a new product and bind the new attribute as a **price impacting** attribute.
5. Open the flow in **Flow Builder** and navigate to the **TariffComparison** screen.
6. Go to the **AddToPriceImpactingAttributes Collection** section of the flow.
7. Add the **attributeCode** to the **PricelmpactingAttributesList**.
8. Activate the flow.