---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4fdc9579af79b37781c115d394e7f5debb2549061c6cd4048322ecfce9388f1
title: Translate Product Catalog Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_data_translation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_data_translation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfea7ce4926d68fd1c06e54efb98dbbc677cdf600aa0d7f7a207fd1b4332f44d
description: Display product catalog data in the user’s configured language with data translation. Localize key Product Catalog Management (PCM) objects so buyers and sales teams can search, filter, and browse in their preferred language, improving accuracy and adoption.
products:
  - Revenue Cloud
release: "264"
---
# Translate Product Catalog Data

Display product catalog data in the user’s configured language with data translation. Localize key Product Catalog Management (PCM) objects so buyers and sales teams can search, filter, and browse in their preferred language, improving accuracy and adoption.

PCM shows product and catalog data only in the org’s base language. This can make it difficult for international teams and customers who expect localized content.

Data translation solves this by letting admins add translated values for products, categories, and attributes. At runtime, users see product names, descriptions, and filters in their configured language, and they can search using local terms.

Data translation improves the global buying experience, reduces errors, and helps organizations expand into new markets with localized catalogs.

Translatable PCM Objects and Fields

 
| Object | Translatable Fields |
| --- | --- |
| Product2 | Name, Description, Help Text, and Picklist values |
| Product Category | Name and Description |
| Product Classification Attributes | Attribute name, Help text, and Picklist values |
| Dynamic Attributes (Picklist type only) | Display values of picklist entries |

How Data Translation Works

- Add translations in bulk (export, edit, and import files) or manually on each record.
- Translations are included in the search index after a full reindex.
- Localized values appear in product listings, filters, and search results.
- Users can search with translated terms. For example, a French user can enter _portable_ and see matching products.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important To use data translation, the Use Indexed Data for Product Listing and Search setting must be turned on in Index and Search Configuration. See [Configure Search Options](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_search_options.htm&type=5&language=en_US).

- **[Set Up Data Translation in Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_set_up_data_translation_in_product_catalog_management.htm&release=264.0.0&type=5)**  
    Enable data translation and add supported languages so you can translate PCM entities into multiple languages. After you enable data translation, you can configure which languages to support and make them available in Product Catalog Management (PCM). Translations appear at runtime only after you configure Index Settings and run a full reindex.
- **[Bulk Export and Import Translation Files](https://help.salesforce.com/s/articleView?id=ind.product_catalog_translate_product2_and_productcategory_data.htm&release=264.0.0&type=5)**  
    Export Product Catalog Management (PCM) translation data into STF or XLIFF files, add your localized values, and import the files back into Salesforce. Use this method to update large volumes of product, category, and attribute translations at once. After import, reindex the catalog so users see the localized values in product listings and search results.
- **[Enter Translations Manually in the Translations Tab](https://help.salesforce.com/s/articleView?id=ind.product_catalog_enter_translations_manually.htm&release=264.0.0&type=5)**  
    Add translations directly on product, category, or attribute records using the Translations tab. Use this method for quick updates or small sets of localized values. After saving translations, reindex the catalog so users see the localized values in product listings and search results.
- **[Use Flow Metadata to Enable Translated Product Catalogs](https://help.salesforce.com/s/articleView?id=ind.product_catalog_enable_translated_catalogs_flow_metadata.htm&release=264.0.0&type=5)**  
    One method for enabling translated product catalogs is to download an updated version of the Discover Products flow and use its metadata to create a new flow.
- **[Example: Provide a Localized French Buying Experience](https://help.salesforce.com/s/articleView?id=ind.product_catalog_example_provide_a_localized_french_buying_experience.htm&release=264.0.0&type=5)**  
    This example shows how data translation changes the runtime experience for French users. See how translated values appear in catalogs, categories, products, and search results. Deliver localized catalogs without duplicate configurations. Buyers benefit from intuitive search and browsing in their preferred language, reducing confusion and improving adoption.
- **[Data Translation Limits](https://help.salesforce.com/s/articleView?id=ind.product_catalog_data_translations_limitations.htm&release=264.0.0&type=5)**  
    There are limitations to where translated product details appear when you use data translation in Product Catalog Management.