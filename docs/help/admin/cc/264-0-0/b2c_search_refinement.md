---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c8ef42fadd52ec7d18f259ad9e893b28f8867dd31a189cff26227c4cde3b851
title: Search Refinement for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_search_refinement.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_search_refinement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 044d55fe3963097890bb73c0aa64aa1261b567c3589ac8e7efa8ea568942f5bd
description: With B2C Commerce, you can let customers refine a search using multiple attributes, such as price, promotion, category, or a product attribute. For example, let customers search for TVs based on-screen size, price and manufacturer, or to search for lenses based on zoom magnification, price, and manufacturer. This is useful if you have a large catalog and any particular customer is only looking for specific products. For example, on an apparel site, most customers are not interested in items that are not in their desired size or color.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Search Refinement for B2C Commerce

With B2C Commerce, you can let customers refine a search using multiple attributes, such as price, promotion, category, or a product attribute. For example, let customers search for TVs based on-screen size, price and manufacturer, or to search for lenses based on zoom magnification, price, and manufacturer. This is useful if you have a large catalog and any particular customer is only looking for specific products. For example, on an apparel site, most customers are not interested in items that are not in their desired size or color.

View refinements in the refinement bar, as shown in the SiteGenesis application, on the left side of the browser. The refinement bar is available after the customer performs a search or selects a category from the navigation bar.

The following example shows three refinements: category, color, and price. Within each refinement are buckets that contain values the customer can refine on. When the customer clicks the green swatch, only green clothing appears in the search results.

![Search Refinements](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_search_slide_05.gif)

Each bucket can contain multiple values. For example, the green swatch can refine the search to include clothes that have sage, emerald, or bottle green as colors. Similarly, the $50–99.99 bucket can refine the search to contain products that are priced $56.00, $79.00, or $99.00.

You configure the refinement bar values in Business Manager as follows:

1\. Category refinements: customers refine by subcategory. This is most useful for customers who have navigated to a top-level category from the menu on the main page.

2\. Attribute refinements: customers refine by attribute values; in this case, they select a particular shade of the color attribute.

3\. Price refinement: customers refine by a price threshold.

4\. Promotion refinement: customers refine by promotions (by Merchant Request only).

5\. Boolean refinements: customers refine by whether a boolean value is set to true or false.

6\. Date refinements: customers refine by whether the date set in a date refinement matches a period set up as a bucket.

You can also import search refinements from the catalog import file.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Create and maintain product attributes in many ways, for example, via import, product edit, or bulk edit. At the time of attribute creation, you might not use the attribute as a search refinement. However, if you decide to use it as a search refinement, understand that the pipe character "|" is reserved and can't be used as a search refinement attribute value.

When a customer clicks a bucket, the link creates a query and passes the value for the refinement to the `Search-Show` subpipeline as an extra parameter. The search query is performed again, rather than iterating over the existing results.

## Condensing Multiple Search Refinement Values

When you select multiple search refinement values to be included for the current search, B2C Commerce creates the same URL for different ordered search refinement value parameters. For example, for _red and blue shoes_, you would see the same URL for _blue and red_ shoes as you would see for _red and blue_ shoes:

```
[...]/shoes/blue|red/
```

## Refinement Inheritance

Refinement definitions are inherited by subcategories by default, but they can be blocked in the subcategory search refinement configuration, so they don't appear in the storefront.

## Deepest Common Category

For all products in a search result set, the deepest common category is the category highest in the catalog structure that all of the products have in common. If you navigate to a category, that category is usually the deepest common category. If you use search to find a result set, the deepest common category can often be the root category of the catalog.

The deepest common category determines the search refinements that appear for a particular search. The deepest common category is calculated based on category assignments below the current refinement category only. The system ignores any assignments to categories outside the current refinement tree. If a search is refined by category, the deepest common category is still calculated based on the actual search result and can therefore be any category below the refinement category.

To find out why a particular set of search refinements is used for a search result, use the Storefront Toolkit Search Information tool to determine the deepest common category. The refinements configured for this category are the ones used for the search result.

- **[Promotion Refinement Code Changes](https://help.salesforce.com/s/articleView?id=cc.b2c_promotion_refinement_code_changes.htm&release=264.0.0&type=5)**  
    The following two files require necessary changes to display promotion refinements in B2C Commerce.