---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee3a28ef12cdc041e88dc9b789d52fc99142cb5ef8fb6c9cf44e436e802bbbd7
title: Import Product Data for a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_product_import_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_product_import_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7cf45c283de68c51f113d77ad631e0a006c02da91ff6f1d8c5bd018ca379437
description: Upload and import the CSV file that contains the products that you want to add or update for use by all stores.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Import Product Data for a B2B Store

Upload and import the CSV file that contains the products that you want to add or update for use by all stores.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

To import prices requires a price book. To import images requires a CMS workspace. To import products and images, we recommend that you use two imports. First import the product, and then import the images. With this approach, you can work with the product data while the image import completes.

If you use the import file to create product variations, create the variation attributes and variation attribute sets before doing the import. If you use the import file to specify an entitlement policy, create the entitlement policy before doing the import.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Merchandising** | **Products**.
3. Click **Import**.
4. Click **Upload Files**.
    
    You can optionally download a simple or advanced CSV template file to use as a starting point for your own file.
5. Navigate to your CSV import file and open it.
6. Click **Import**.
7. Select the catalog, price books, and CMS workspace for the import.
8. Click **Start Import**.
    
    Because the import is asynchronous, you can perform other tasks while the import processes. When the import finishes, the Commerce app posts an import completed notification. The Import Summary report shows the import results, including any errors caused by rows or column headings. If you have errors, fix the file, and import it again.
9. (Optional) Cancel the import.
    1. In the Import Summary, click **Cancel**.
    2. Confirm the cancellation, and click **Cancel Import**.

#### See Also

- [Import Data Using a CSV File to a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_import_products_global.htm&release=264.0.0&type=5 "Import up to 10,000 products and related entities in bulk using a CSV file. Use the imported products in your B2B stores.")
- [CSV File Format for Importing Product Data to B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_prod_import_csv.htm&release=264.0.0&type=5 "You can import product data into B2B Commerce by creating a CSV file. Specify column headings for Product, Category, and Price Book information. Each row in the file represents a unique product and its variations.")
- [Pricing for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_pricebooks.htm&release=264.0.0&type=5 "B2B Commerce offers two pricing models: standard pricing and advanced pricing. Advanced pricing doesn’t replace standard pricing. Instead, advanced pricing adds capabilities to standard pricing. If you use advanced pricing, you set up price books just as you do for standard pricing. When you enable advanced pricing, it’s enabled for all stores in your org. Compare the two approaches to choose the model that best fits your store's pricing needs.")