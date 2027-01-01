---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 669eee6f22937aa7fc21f01b083c0002c73609bc396ce05ff43b356aaf76315d
title: Product Search Deep Link Search Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_deep_links_product_search_parameters.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_product_search_parameters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5daccb15b80fd00134fc35108f77c7726ff65583a83f9426989078724e0422e4
description: Use the search and category parameters in the Point of Sale product search deep link to initiate a search for specific content.
products:
  - Commerce
release: "264"
---
# Product Search Deep Link Search Parameters

Use the search and category parameters in the Point of Sale product search deep link to initiate a search for specific content.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Settings from the "Search Parameters" tab can be combined with settings from the "Search Controls" tab.

## Search Query

Specify what keywords to search for. If this field is left blank, then by default a star search will be performed. This means that the search query is an asterisk, i.e., \*, and all available products will be shown.

## Category Search

To search by category, select one or more categories from the category tree view.

![A product category tree in CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_deep_links_product_search_parameters_category_tree.png)

- To select a category click the title.
- To expand or collapse a category, click on the arrow icon next to the category title.
- To remove a category after it has been selected, click on the red X icon. The end user sees a category search of "Accessories" and "Sale".

![The POS app displaying a category search of "Accessories" and "Sale".](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_deep_links_product_search_parameters_search_in_app.png)

## Category Search Behavior

The Category Search Exact server setting affects the behavior of category search. By default, category search returns only products whose categories are an exact match of the category search query. For example, a search for the category "New Arrivals" returns products in the "New Arrivals" category but not "New Arrivals > Dresses" or "New Arrivals > Pants".

However, if the server setting is set to false, a category search of "New Arrivals" will return products with partial category matches as well (that is, child categories). In the previous example, this would include the categories "New Arrivals", "New Arrivals > Dresses" and "New Arrivals > Pants".

## Manually Enter Category (Advanced)

This feature should be used with caution. When a category is expected to become available in an upcoming feed, it is possible to point to that category ahead of time.

1. Click "Manually Enter Category" to expand this section.
2. Enter the category.
3. Click the Save icon.
4. To enter multiple categories, repeat the steps above.

## Fallback Category

Users can remove category filters by tapping the X icon on the PLP screen. By default, once the user removes all of the selected categories a star search is performed (i.e., all available products). However, configuring a Fallback Category changes this behavior so that after removing all category filters search results are shown for the Fallback Category.

Click the Checkmark icon to the right of the category title to set the Fallback Category

![The checkmark icon to the right of the category title to set the Fallback Category.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_deep_links_product_search_parameters_fallback_chedkbox.png)

## Filters Categories

This field filters the category tree so that it is easy to find categories to select.

![The categories being filtered by the keyword bags.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_deep_links_product_search_parameters_search_categories.png)

## Search Title

![The search title being set as Christmas](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_deep_links_product_search_parameters_search_title.png)

On iOS, the title on the navbar is affected. When the "Search Title" is not specified, then by default the title on the search page is "SEARCH."

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note This setting does not affect iOS if the Show Logo in All Screens app config setting is enabled.

![The POS app showing a search title displaying the word Christmas.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_deep_links_product_search_parameters_title_in_app.png)