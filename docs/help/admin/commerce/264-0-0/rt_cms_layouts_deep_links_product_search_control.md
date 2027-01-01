---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e5282a8f8601d854101e87c8fa525f4ee094ee49a42973ccdd4c41bd52e4cb8
title: Product Search Deep Link Search Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_deep_links_product_search_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_product_search_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b6e0e05b0e27c0b2fb5f2976694a3d3ae821ae069827966a9f0cb3451ef62a4
description: Use the search controls in the Point of Sale product search deep link to determine various default settings for a search, such as search order, filters, and style of results shown.
products:
  - Commerce
release: "264"
---
# Product Search Deep Link Search Control

Use the search controls in the Point of Sale product search deep link to determine various default settings for a search, such as search order, filters, and style of results shown.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Settings from the "Advanced Search" tab can be combined with settings from the "Search Parameters" tab.

## Sort Options

The default sort logic is by relevance. "Sort by price (Ascending)" and "Sort by price (Descending" are also available as options in the dropdown menu.

## Top Bar Filter

Enabling the Top Bar Filter hides the normal search options (i.e., Filter, Sort, and Display Style) and instead shows a list of options within a filter category like gender, size, or color. The filter options are horizontally scrollable and allow the user to apply a filter more easily. When a Top Bar Filter has been selected, the product search preview shows an example of a Top Bar Filter.

![The top bar filter in the POS app showing options to select results for men or women.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_deep_links_product_search_control_top_filter_bar.png)

## Price Filter Options

The search results can be filtered by Price At Least and Price At Most.

## Preselected Variant Options

This field controls which variants are selected when a user goes from the product search page to the PDP. By default, Color is always selected when a user lands on the PDP. You can additionally specify if an additional variant (e.g., Size) should also be selected.

## Show Search Options

By default Show Search Controls is checked, meaning that the "Filter," "Sort," and "List" buttons will appear at the top of the product search view. Unchecking Show Search Controls causes these buttons to be hidden.

## Search Config

You can apply a specific set of search rules to a search query by specifying which Search Config should be used. Refer to the [Product Search Config](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_product_search_settings.htm&release=264.0.0&type=5 "Configure the product search function in the Point of Sale CMS to define the data fields used to match query text in search requests.") article for more information about configuring search rules.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important The deep link stores the search config you select. If you delete that search config, the deep link stops returning products until you select a valid search config and publish the layout. See [Deleting a Search Configuration](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_product_search_settings.htm&release=264.0.0&type=5).

## Additional Filters

It is possible to add custom filters based on any product field. For example, if "SalesPrice" is a field that is populated after ingesting the product feed, then this custom filter returns all products whose SalesPrice is exactly equal to 20.

![Definition of an additional filter in the UI set to filter items by a sale price of 20.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_deep_links_product_search_control_additional_filters.png)

To check the values that are populated for the various product fields go to **Products** > **Products** > **View Products** > **View Details**.