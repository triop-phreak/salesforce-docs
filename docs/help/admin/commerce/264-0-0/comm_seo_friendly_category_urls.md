---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ad2dacc1d56969af6b5bd7b6cb4f75aebc70242f6b8843b590d518955107361
title: SEO-Friendly URLs for Store Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_seo_friendly_category_urls.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_seo_friendly_category_urls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d043b308b378700e446ec7d8556258068693bd0fdf500f652307a2a0969d9e9
description: Set up SEO-friendly URLs for a B2B Commerce store’s categories in bulk using a category import. When you perform a category import, you can also add or update category paths and descriptions.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# SEO-Friendly URLs for Store Categories

Set up SEO-friendly URLs for a B2B Commerce store’s categories in bulk using a category import. When you perform a category import, you can also add or update category paths and descriptions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

- **[Import Category Data for a B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_seo_import_category_data.htm&release=264.0.0&type=5)**  
    Use a category import to add or update category paths, descriptions, and their corresponding SEO-friendly URL slugs. Product import files can also include columns for categories, but a product import can’t include URL slugs or descriptions for categories.
- **[CSV File Format for Importing Category Data for a B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_seo_category_urls.htm&release=264.0.0&type=5)**  
    When you construct a category import file, specify column headings that correspond to category path, URL slug, and category description information. Each row in the file represents a category and its structure. The column headings are case-insensitive, and the columns can be in any order.