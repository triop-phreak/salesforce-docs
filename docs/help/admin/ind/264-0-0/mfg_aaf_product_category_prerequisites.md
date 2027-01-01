---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90748459a2ce77d349b1f200288700fb5dfa55dd420547661d269286a3655d29
title: Prerequisites for Advanced Account Forecast Product Category
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_aaf_product_category_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_product_category_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c6d2569bb5543f7af810447afae7b77df9252f6f6f5f9b6c24c899edd1d9112
description: Complete these prerequisites before you start using the Advanced Account Forecast Product Category app.
products:
  - Manufacturing
release: "264"
---
# Prerequisites for Advanced Account Forecast Product Category

Complete these prerequisites before you start using the Advanced Account Forecast Product Category app.

- Use the Category, Product Category, and Product Category Product objects to store the product and category data for generating forecasts.
- Use the Is Primary Category field on Product Category Product to define the primary category for the product. Forecasts only for products with a primary category are generated and shown in the grid.
- Define a parent category for the highest level category to be considered for generating forecasts. For example, to generate forecasts for Top Category (parent category for all other categories), define its parent category as Super Category.