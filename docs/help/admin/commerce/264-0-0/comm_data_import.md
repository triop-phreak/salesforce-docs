---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 804cbc4bda84019f65fd43c0891b91f537c2923e775e26c197bf15b64785cee9
title: Import and Export Commerce Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_data_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_data_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ac3687421cbabe9ed4bdd7329f5914905e90a857816ad818b30b247f6ec0af3
description: Import data, including products, product variations, and images, by uploading a CSV file. Perform other tasks while the import runs asynchronously. You can import up to 10,000 products with nine images each per session, though import times may increase with more images. We recommend using the CSV file import process, but for large imports, use Data Loader. You can also export data for up to 300,000 products to a CSV file.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Import and Export Commerce Data

Import data, including products, product variations, and images, by uploading a CSV file. Perform other tasks while the import runs asynchronously. You can import up to 10,000 products with nine images each per session, though import times may increase with more images. We recommend using the CSV file import process, but for large imports, use Data Loader. You can also export data for up to 300,000 products to a CSV file.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_tip.png)

Tip For faster performance when importing to a Commerce site that uses nonenhanced CMS workspaces, we recommend importing images in a separate CSV file. First import a file that contains only product information and related entities. Then import a separate file that includes only the product IDs and images.

You can run one only Commerce import job, including category or product imports, at a time. If a Commerce import job is running, wait for it to complete or cancel it before starting a new import.

Using CPQ (Configure, Price, Quote) triggers isn’t compatible with a CSV import.

- **[Image Import for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_import_images.htm&release=264.0.0&type=5)**  
    Product images and attachments that customers see when visiting your store are typically linked to a Salesforce CMS workspace. Usually the images are stored on a host external to Salesforce. You can configure the external host as a trusted site for your org. If you don’t have a CMS workspace, create one before beginning the import.
- **[Default Import Records for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_store_import_defaults.htm&release=264.0.0&type=5)**  
    When you create a store, several required records are created by default. The only default record that you can delete is the category.
- **[Import Data Using a CSV File to a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_import_products_global.htm&release=264.0.0&type=5)**  
    Import up to 10,000 products and related entities in bulk using a CSV file. Use the imported products in your B2B stores.
- **[Import Using Data Loader](https://help.salesforce.com/s/articleView?id=commerce.comm_import_using_data_loader_overview.htm&release=264.0.0&type=5)**  
    We recommend that you use the CSV data import file to import data into the Commerce app. The commerce import file maintains the correct relationships between commerce objects and supports importing up to 10,000 products with nine images each, along with the required updates to records in related objects. Typically, more than 50,000 updates are required to related objects for 10,000 imported commerce products. However, if you want to bulk import more than 10,000 products with nine images each, you can use the Salesforce Data Loader tool.
- **[Export Commerce Data for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_export.htm&release=264.0.0&type=5)**  
    Export up to 300,000 products to a CSV file. Only product columns, including product variations, are included in the export. Large exports can result in more than one CSV file. Filters and sorting applied to the product workspace are reflected in the export file. All product fields, both standard and custom, that appear in the workspace are included in the export file.
- **[Use Imported Orders and Assets in B2B Commerce Flows](https://help.salesforce.com/s/articleView?id=commerce.comm_assign_app_usage_tag_migrated_records.htm&release=264.0.0&type=5)**  
    Automated business processes in B2B Commerce use the application usage tag to recognize which records they can act on. When you migrate orders and assets from an external system, assign the B2B Commerce tag to the migrated records so that you can use them in B2B Commerce flows.