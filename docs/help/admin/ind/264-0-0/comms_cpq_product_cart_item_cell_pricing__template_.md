---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cb1dda2792acf4f8cfdd2d39f49d0e1c7b9ab83238e8dfda102b78acbd9c15e
title: cpq-product-cart-item-cell-pricing (template)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cpq_product_cart_item_cell_pricing__template_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_cell_pricing__template_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fcc607e6d79d8008ff3c8780741f2428580100f48c5a0632f9b9a7710ce4b63
description: The cpq-product-cart-item-cell-pricing template provides the structure for the Apply Adjustment dialog box.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# cpq-product-cart-item-cell-pricing (template)

The cpq-product-cart-item-cell-pricing template provides the structure for the **Apply Adjustment** dialog box.

In ​Salesforce Industries Communications, Media, and Energy Summer '18, cpq-product-cart-item-cell-pricing reuses the adjustment plan and policy area in the template for both adjustment by values and adjustment by code.

**Template Type**

Cards

**Code**

HTML, CSS/SCSS

**Image**

![The Adjustment window is empty except for a Close button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_adjustmentdialogbox_empty.jpg)

**Upgrade from Vlocity CME Winter '18 to Vlocity CME Summer '18**

When upgrading from ​Salesforce Industries Communications, Media, and Energy Winter '18 to ​Salesforce Industries Communications, Media, and Energy Summer '18, you must make the following changes to the HTML in the Card Designer.

In CME Summer '18, add the following HTML:

```
<!-- Adjustment Plan and Policy Block --> code after  <!-- End Adjustment Code -->
```