---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96796298b1e028d8949d3cf290ce3e5b78d7b8cbeadae9143aee11c4f8bfdf98
title: Variation Slicing by Category
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_variation_slicing_by_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_variation_slicing_by_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a192ed92b17c610312c90dd56b12b19cfd964931dafb74bf5227c8fa885c2e6
description: If you have a B2C Commerce variation product, it can appear in search results or landing pages using a single image or multiple images. Salesforce recommends using variation groups to show products in different categories. However, you can also show the same product differently in the keyword search results and in different categories, depending on the slicing rule used.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Variation Slicing by Category

If you have a B2C Commerce variation product, it can appear in search results or landing pages using a single image or multiple images. Salesforce recommends using variation groups to show products in different categories. However, you can also show the same product differently in the keyword search results and in different categories, depending on the slicing rule used.

## Slicing Rule Inheritance

Configure the default slicing rule of a variation product on the Product page Variation tab of the base product. The default slicing rule is used to determine whether the variation product appears as a single search result with a single image or is sliced and appears with a search result for each variation product with its own image. Keyword search uses the default slicing rule. However, to override the default slicing rule for a product, define a slicing rule for a specific category.

Configure a category-specific slicing rule on the Category Edit Details page Variation Attribute Values tab of the base product. If the category-specific rule is different from the default slicing rule, it overrides the default rules for searches refined by the category. In the storefront, this means that if the customer searches for the product, it appears according to the default slicing rule; whereas if the customer navigates to the product for that category or refines the keyword search, it appears according to the category-specific rule. If one of the categories for the product has slicing enabled, the default slicing rule isn’t applied for products searched from the root or parent category unless the root or parent category is also assigned to the product. If the product is assigned to multiple categories and shown differently in each category, the keyword search shows both versions of the product: the base product with swatches from one category and the variation product slices from the other category.

## Assigning Variations to Categories

A product variation or base product can be assigned to one or more categories. Each category shows the base product or the variation products assigned to them, depending on the category-specific slicing rule. If the product isn't sliced, the base product image is used. If a product is sliced, then the online variation products are each shown separately.

Each variation product can be configured to include a subset of variation values for a specific category. For example, if you have a product in red, green, and blue, you can assign only the red and green variations to the category. Assigning only the red, and green variations results in only the red, and green products showing in the category.

All variation products inherit the attributes assigned via the classification category, even when the assignment is configured to include a subset of variation attributes. This means that although only the red and green variations appear for the category, if the customer clicks the product detail page for a variation, all available variation products appear in swatches, and can be selected with the correct pricing, and added to the cart.

If you have a three-dimensional variation product, in which there are multiple slicing attributes, such as (color, style, and size), multiple variation values can be selected per category assignment, but only the products that have the intersection of all assigned values are assigned to the category. For example, a merchant selects red and Petite as the active variation values for a three-dimensional base product that is sold in four sizes. The intersection is Red Petite 2, Red Petite 4, Red Petite 6, and Red Petite 8.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Three-dimensional slicing isn't included in SiteGenesis functionality.

The storefront presents active variation values based on the category that is being viewed. For example, if the shopper is viewing the sale category and only red values are assigned to the category, the shopper doesn't see swatches for other colors in the search results, but does see them on the product detail page. When a base product is assigned to more than one category and the selection of variation values is identical, only one search result appears in the storefront.

Keyword search, however, returns all variations assigned to any category.

When a slicing variation is assigned to a category, it affects how the variation appears for the category, but not its availability. This means that assigning or unassigning non-slicing attributes doesn't change how the product appears or the variations that are available for sale. For example, it doesn't matter if the size 6 variation of the product is assigned to the category, because it doesn't change whether variations are sliced or not and doesn't affect the sizes that are available on the product detail page.

## Import and Export

Catalog import and export include the category-assignment slicing rule.

## Active Data

Active data is aggregated at the category level so that category sorting rules reflect totals for the category.

#### See Also

- [Control Category Slicing and Product Variations in Visual Merchandising](https://help.salesforce.com/s/articleView?id=cc.b2c_vm_category_slicing_variations.htm&language=en_US)