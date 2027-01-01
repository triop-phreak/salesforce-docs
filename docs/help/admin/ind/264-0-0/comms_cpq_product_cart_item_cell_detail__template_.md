---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25b5ac6a72e4a5466eeb047fcbb9f55c8e7cb9ac3e21539222ac4ccefd7c2a28
title: cpq-product-cart-item-cell-detail (template)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cpq_product_cart_item_cell_detail__template_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_cell_detail__template_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5dff50d81b3d45704997a1bd6f20efae62a0ee1606c31a9d891ae27af8861dc
description: The cpq-product-cart-item-cell-detail template provides the structure for the Price Details dialog box.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# cpq-product-cart-item-cell-detail (template)

The cpq-product-cart-item-cell-detail template provides the structure for the **Price Details** dialog box.

In ​Salesforce Industries Communications, Media, and Energy Summer '18cpq-product-cart-item-cell-detail provides multi-language support to translate price list entry text.

**Template Type**

Cards

**Code**

HTML, CSS/SCSS

**Image**

![The Details window is blank except for a Close button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_pricedetailsdialogbox_empty.jpg)

**Upgrade from Vlocity CME Winter '18 to Vlocity CME Summer '18**

When upgrading from ​Salesforce Industries Communications, Media, and Energy Winter '18 to ​Salesforce Industries Communications, Media, and Energy Summer '18, you must make the following changes to the HTML in the Card Designer.

```
<th scope="row" class="cpq-detail-row">
  <div class="cpq-cell-header">{{record.Description}}</div>
</th>
<th scope="row" class="cpq-detail-row">
  <div class="cpq-cell-header" cpq-translate="PriceListEntry.DisplayText">{{record.Description}}</div>
</th>
```