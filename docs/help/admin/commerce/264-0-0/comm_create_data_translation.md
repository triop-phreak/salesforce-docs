---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db7e0693718d5958392646d79eaab1aa3ae8bbe4f60319fdafa4175741de1ed8
title: Manually Localize Product, Category, and Promotion Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_create_data_translation.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_create_data_translation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8313901737d23c134da3a10dc23bc90d7dec0ccca17f0bf8e3ae7d96174f69a4
description: You can manually enter translated text for your B2B product and category names and descriptions. To translate promotion names and descriptions, you must use Translation Workbench. To perform bulk translations for product, category, or promotion data, use Translation Workbench.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Manually Localize Product, Category, and Promotion Data

You can manually enter translated text for your B2B product and category names and descriptions. To translate promotion names and descriptions, you must use Translation Workbench. To perform bulk translations for product, category, or promotion data, use Translation Workbench.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

To do bulk translations, see [Translation Workbench](https://help.salesforce.com/articleView?id=platform.workbench.htm&type=5&language=en_US). If your store uses multiple languages and Translation Workbench is enabled, translate product data for each store language, including the store’s default language, in order for product fields to be searchable.

To manually localize product or category data:

1. Go to the product or category that you want to add translations to.
2. Click the **Translations** tab.
    
    The Translations tab is available when you have Data Translation enabled for your org. See [Enable Data Translation](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_data_translation.htm&release=264.0.0&type=5 "When you enable data translation, you can translate the data stored in your B2B store product, category, and promotion fields. You can also enable data translation for custom text and URL fields on the product and category objects.").
3. Click **Add Translation**.
4. Select the language, and enter the translated product or category name and description.
5. To apply the translation, rebuild the search index. See [Update the Commerce Search Index](https://help.salesforce.com/s/articleView?id=commerce.comm_search_index_build.htm&release=264.0.0&type=5 "Update your search index so that changes to your products appear on your search and category pages. You can manually update the index or turn on automatic system updates.").