---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56ad8b933a3240767825f0d076dc4652d0f883bc1eeb4c222111e915d0bca64d
title: Availability Ranking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_using_availability_ranking.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_using_availability_ranking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd5f71486506b93952dd9630dff3c1fd1c9adb713424e4bcf49cc0abd6eddcc8
description: Order search results based on the availability of items. Availability is set through the inventory feature in B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Availability Ranking

Order search results based on the availability of items. Availability is set through the inventory feature in B2C Commerce.

To use the Availability Ranking feature to manipulate the search result based on product availability:

- Enable or disable dynamic ranking based on availability.
- Set an availability threshold, which determines if a product is pushed to the end or to the beginning of the search results.

Select the **Availability** model attribute for a sorting rule to place products in order by availability. Usually this is used to push unavailable items to the end of search results.

For information on how to control low SKU coverage, in which some variations of a base product have low availability, see [SKU Coverage](https://help.salesforce.com/s/articleView?id=cc.b2c_sku_coverage.htm&release=264.0.0&type=5 "SKU Coverage is the normalized ratio between the total number and the number of available variations of a B2C Commerce base product. SKU Coverage is the same for all sites that share an Inventory list, so it's a site-specific value.").

When a customer places an order in the storefront, or a merchant changes the inventory information in the Business Manager or through a feed, update the availability index to reflect these changes. Use incremental indexing to update the index about every 30 seconds, or use a scheduled index rebuild at a longer interval.

You can also set an availability low ranking threshold. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then navigate to **site** | **Search** | **Search Preferences**. If you set an availability threshold, then products with a normalized availability less than this number are pushed to the back of the search results.

Normalized Availability is a percent value, expressing the availability on a scale of 0.0–1.0 and is calculated for a product (p) by the following formula:

![Normalized Availability](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_search_and_navigation_8680.gif)

You enable the availability ranking search feature on your staging instance. You then enable incremental indexing for the availability indexes. The staging index is purely for testing the value of the availability threshold.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The availability ranking only groups the affected products and pushes them to the end of the search result list. It doesn’t sort the products by descending availability.

The availability rank of a base product derives from the availability ranks of the variation products it represents in the search result.

The availability rank of a product set derives from the set of products it represents in the search result. For example, a base product isn't moved to the bottom of the search result if at least one of the variation products it's representing in the search result is available.

## Availability Indexing

B2C Commerce storefront product search features enable your application to filter and sort search results based on inventory data. Exclude a product from the search results if it's out of stock or pushed up or down in the search results due to low availability. The data used for inventory filtering and sorting is contained in your site or organization's availability search index.

Each site has its own availability search index. Multiple sites that share inventory list also share search availability index. The incremental or full rebuild of the index is a time and resource critical process, depending on inventory turnover, the number of complex products (variations, bundles, sets) in the storefront catalog, and the sorting rules used in the site. After you rebuild your availability index, it is built incrementally and automatically.

The availability indexing process relies completely on the inventory list record data, ignoring the online status of products. In the availability search index, a product is marked as available if it’s in-stock, regardless of the online status of the product at indexing time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note When using Omnichannel Inventory, availability is calculated based on cached availability data from Omnichannel Inventory.

The aggregated values for availability-based sorting attributes (Availability, ATS, TimeToOutOfStock, SKUCoverage) for complex products (base products, bundles, sets) are also calculated at search run time. The aggregation takes all subproducts (variation products, bundled products, set products) into consideration that are contained in the product search index, even if these products are currently offline (that is, products are contained in the product index, but the online-from date is tomorrow).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note B2C Commerce, when filtering and sorting search results based on availability attributes, considers a product's online-from and online-to dates. Because online status isn't considered in the availability indexing process, a product is considered available as soon as its online-from date is reached.