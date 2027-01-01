---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0a8e77210f369662b90514976fb4babe77983665a2c010cda8945f44955ba1a
title: Exclude Unavailable Products from Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_exclude_unavailable_products_from_search_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_exclude_unavailable_products_from_search_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 452a53f45436eb3b2e9c3c5fb06da999d05710dbf4b4465364d4829d5b36babb
description: Use the B2C Commerce Search module to exclude unavailable products from search results in the storefront at the site level and at the product level. This avoids showing customers products they can't purchase.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Exclude Unavailable Products from Search Results

Use the B2C Commerce Search module to exclude unavailable products from search results in the storefront at the site level and at the product level. This avoids showing customers products they can't purchase.

The site-level feature, describe here, is only useful for sites that use an inventory list to control availability. The deprecated _in-stock_ product attribute doesn't control the availability.

A product is considered available if one of the following is true:

- It has an inventory record with an `ATS > 0`, or
- It has no inventory record but the default-in-stock flag of the site inventory list is true.

Inventory records for base products have no effect on whether they appear in search results because the availability of such products is determined by the availability of their variation products. The same is true for product-sets. Bundled products are available if one of the following is true:

- It has an inventory record with an `ATS > 0`.
- It has no inventory record, and the ATS (which is calculated based on the availability of the bundled products) > 0.

To remove unavailable products from searches:

1\. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Search** | **Search Preferences**.

2\. Check the option **Show Orderable Products Only**.

3\. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then navigate to **Search** | **Search Indexes** and rebuild the product index.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If the search preferences Show Orderable Products Only option is enabled, unavailable products don't appear during storefront keyword searches and browsing operations, but unavailable products are still reachable by direct link.

If a merchant requires the flexibility to show or hide unavailable products per query, the Business Manager Show Orderable Products Only option can be overridden programmatically. The Search pipelet offers an optional input parameter, `OrderableProductsOnly`, which can be used to specify the desired behavior. The class `dw.catalog.ProductSearchModel`, has a similar property.