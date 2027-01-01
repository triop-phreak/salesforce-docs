---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 270ea2648f8cafc8e44801961fd72abd4fda92bf546af296d7d1fcd892b001bc
title: Product Catalog Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_product_catalog_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_catalog_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccd3c8acd731f9e34bb6ffe80322b097cf59601001a645ece44d49624c70dde7
description: Set attribute display orders across levels to guide reps through configurations, and easily convert simple products into bundles without creating records. Replace the generic cog icon with a clear text button, and hide the Add button to prevent incorrect selections. Automate cache invalidation to maintain accurate product details, and cache list prices for instant updates. Quickly locate items by typing any part of a Product Name, Product Code, or Product SKU by using prefix and partial search.
products:
  - Cross Cloud
release: "264"
---
# Product Catalog Management

Set attribute display orders across levels to guide reps through configurations, and easily convert simple products into bundles without creating records. Replace the generic cog icon with a clear text button, and hide the Add button to prevent incorrect selections. Automate cache invalidation to maintain accurate product details, and cache list prices for instant updates. Quickly locate items by typing any part of a Product Name, Product Code, or Product SKU by using prefix and partial search.

- **[Simplify Product Configuration with Custom Attribute and Category Ordering](https://help.salesforce.com/s/articleView?id=release-notes.rn_product_catalog_display_order_attributes.htm&release=264.0.0&type=5)**  
    Help your sales reps navigate complex configurations by arranging attribute categories and attributes in a logical sequence. Previously, you couldn’t control the display order of attribute categories, and attributes appeared alphabetically by name. You can now set or change the display order at the Product Classification, Product Subclassification, or Product level. Products inherit the ordering from their classification, and sales reps see the sequence in the Configurator UI.
- **[Reuse Existing Simple Products as Bundles](https://help.salesforce.com/s/articleView?id=release-notes.rn_product_catalog_reuse_existing_simple_products_as_bundles.htm&release=264.0.0&type=5)**  
    Convert your existing simple products into bundles with a quick update to the product type. Previously, transitioning a simple product into a bundle required building a separate product record.
- **[Guide Sales Reps Through Product Setup with Dynamic UI Controls](https://help.salesforce.com/s/articleView?id=release-notes.rn_product_catalog_guide_sales_reps_through_product_setups_with_dynamic_ui_controls.htm&release=264.0.0&type=5)**  
    Give your sales reps a clear starting point for configuring products by replacing the generic cog wheel icon with a custom text button. A text button provides clear, immediate direction that is easier to spot than the standard icon. You can also hide the Add button for static or configurable products or both, which prevents sales reps from adding products incorrectly. With UI and performance enhancements, product discovery is more intuitive, and you can track the progress of adding or deleting a product.
- **[Discover Products Faster by Using Price Book Filters](https://help.salesforce.com/s/articleView?id=release-notes.rn_product_catalog_discover_products_faster_using_price_book_filters.htm&release=264.0.0&type=5)**  
    When browsing large catalogs with minimal price book overlap, you could encounter situations where no products or only a few products appeared. With price book filtering, you can now see complete product lists when browsing catalogs. This early filtering retrieves only products associated with the selected price book, so sales reps see relevant results without wading through the full catalog.
- **[Find Products with Prefix Matching and Partial Search](https://help.salesforce.com/s/articleView?id=release-notes.rn_product_catalog_find_products_with_prefix_matching_and_partial_search.htm&release=264.0.0&type=5)**  
    Index and Search now support prefix matching for Product Name or Product Code, or Product SKU fields when marked as searchable. For more flexibility, partial search helps sales reps find products by typing any portion of Product Code or Product SKU, including the beginning, middle, or end, without needing exact formatting or delimiters.
- **[See Instant Updates in Product Discovery While Building Quotes](https://help.salesforce.com/s/articleView?id=release-notes.rn_product_catalog_see_instant_updates_in_product_discovery_while_building_quotes.htm&release=264.0.0&type=5)**  
    Add or remove products with instant feedback as you build a quote in Product Discovery. Product Discovery uses optimistic UI patterns when Transaction Preview, Configuration Rules, Product Recommendations, and Auto Save settings is turned on. Badges highlight products added to prevent duplicate selections. Quote totals and transaction previews refresh in the background without blocking your page. Previously, sales reps waited for loading indicators to complete after every product selection, which slowed down multi-product quoting.
- **[Get Accurate Product Details with Automated Product Cache Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_product_catalog_get_accurate_product_details_with_automated_product_cache_management.htm&release=264.0.0&type=5)**  
    Automatically invalidate stale cache data and retrieve up-to-date product information whenever product details change. Product Catalog Management Cache recursively identifies all impacted products and clears their cached data. Subsequent requests retrieve updated details instantly without manual cache refreshes or administrative intervention.
- **[Get Faster Product Pricing with List Price Caching](https://help.salesforce.com/s/articleView?id=release-notes.rn_product_catalog_get_faster_product_pricing_with_list_price_caching.htm&release=264.0.0&type=5)**  
    Retrieve product details and pricing faster when building quotes. Product Catalog Management now stores list prices from price book entries alongside product details in the cache. Pricing is read directly from the cache instead of resolved through a pricing procedure, providing sales reps with immediate pricing updates.
- **[Keep Your Product Index Current with Automatic Rebuilds](https://help.salesforce.com/s/articleView?id=release-notes.rn_product_catalog_keep_your_product_index_current_with_automatic_rebuilds.htm&release=264.0.0&type=5)**  
    Automatically rebuild your product index when catalog changes affect it, so search and product listing results stay accurate for your sales reps. Previously, you had to manually rebuild the index after every product or search option update.
- **[Changed Connect REST APIs in Product Catalog Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_product_catalog_changed_connect_rest_api_response_body.htm&release=264.0.0&type=5)**  
    Present a product's attribute categories in a consistent, predetermined order. The single and bulk Product Detail APIs now return the display sequence of each attribute category in the response.
- **[runtime\_industries\_cpq Namespace](https://help.salesforce.com/s/articleView?id=release-notes.rn_runtime_industries_cpq_namespace.htm&release=264.0.0&type=5)**  
    Work with product variations and units of measure during product discovery and selection. The runtime\_industries\_cpq namespace includes new classes and properties that represent a product's variation attributes, variation class, child variations, and units of measure.