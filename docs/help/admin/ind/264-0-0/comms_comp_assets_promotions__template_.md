---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17ceb7bf3607e45d4db8b4fc67b5c4b1bb2ace8119f22f68d665559f40fc92ca
title: comp-assets-promotions (template)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_comp_assets_promotions__template_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_promotions__template_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3de2cd5c0e92c6f7889c43db79029aa8489c92ac7a3a68659f4e3a6e89a7d2da
description: The comp-assets-promotions template provides the space for the Promotions tab on the cards-based Assets and Review Cart Visualforce pages.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# comp-assets-promotions (template)

The comp-assets-promotions template provides the space for the **Promotions** tab on the cards-based Assets and Review Cart Visualforce pages.

In ​Salesforce Industries Communications, Media, and Energy Summer '18, comp-assets-promotions has been changed to provide multi-language support to translate Promotion Name.

**Template Type**

Containers

**Code**

HTML, CSS/SCSS

**Image**

![The layout includes a filter with the All value displayed, and table columns Promotion Name, Description, Commitment Start Date, Commitment End Date, Cancellation Date, and Reason for Cancellation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/assets_promotions_compassetspromotionslayout.jpg)

**Upgrade from Vlocity CME Winter '18 to Vlocity CME Summer '18**

When upgrading from ​Salesforce Industries Communications, Media, and Energy Winter '18 to ​Salesforce Industries Communications, Media, and Energy Summer '18, you must make the following changes to the HTML in the Card Designer.

```
<div ng-show="record[field.fieldName].dataType != 'DATETIME'">
<div ng-show="record[field.fieldName].dataType != 'DATETIME'" cpq-translate="Promotion.Name">
```