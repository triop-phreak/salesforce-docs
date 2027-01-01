---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78f2924d81f0c841bfdd38dd101c45d869cc0ad9fc0de14e1a7d9f01ef06c00f
title: Streamline Customs Tracking and Scale Catalog Invoicing for Mexico
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_pos_fiscalpop_mexico_product_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_fiscalpop_mexico_product_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c3db4d73dbf3a8e6b479d8c9363e6046652fc969e2cac0f2df15f72c37f5626
description: Simplify cross-border operations and support complex product catalogs by mapping item-specific attributes at the product level. POS automatically fetches and populates IRS catalog codes (claveProdServ), customs entry numbers (pedimento), and product IDs during order processing to construct fully compliant fiscal requests.
products:
  - Cross Cloud
release: "264"
---
# Streamline Customs Tracking and Scale Catalog Invoicing for Mexico

Simplify cross-border operations and support complex product catalogs by mapping item-specific attributes at the product level. POS automatically fetches and populates IRS catalog codes (claveProdServ), customs entry numbers (pedimento), and product IDs during order processing to construct fully compliant fiscal requests.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Integrations | Fiscalization** and edit the configuration. Configure the **IRS Catalog ID** and **Pedimento** fields. POS automatically populates Product ID and requires no configuration.

![The IRS Catalog ID and Pedimento fields in the Mexico fiscalization configuration in CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/rn_comm_pos_fiscalpop_mexico_product_fields.png)

#### See Also

- [_Salesforce Help:_ Setup and Configure Merchants - Mexico (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_setup_and_configure_merchants_mexico.htm&language=en_US)