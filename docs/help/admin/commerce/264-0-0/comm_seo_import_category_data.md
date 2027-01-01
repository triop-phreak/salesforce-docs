---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fdc0a39172f537d5a0e2dd0b263c2b6af3b207630c640fac9b9e972777b8018
title: Import Category Data for a B2B Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_seo_import_category_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_seo_import_category_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42db3a89620280102f2e25e890254b627caf06e5300128e3806e95f91c35d818
description: Use a category import to add or update category paths, descriptions, and their corresponding SEO-friendly URL slugs. Product import files can also include columns for categories, but a product import can’t include URL slugs or descriptions for categories.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Import Category Data for a B2B Commerce Store

Use a category import to add or update category paths, descriptions, and their corresponding SEO-friendly URL slugs. Product import files can also include columns for categories, but a product import can’t include URL slugs or descriptions for categories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the App Launcher, find and select **Catalogs**.
2. Select a catalog.
3. On the Categories tab, click **Import**.
4. Click **Upload Files**. You can optionally download a sample data import file to use as a starting point for creating your file.
5. Click **Import**. Because the import is asynchronous, you can perform other tasks while the import processes. To get the status of the import, refresh the page or click the refresh button. The Import Summary report shows the import results, including any errors caused by rows or column headings. If you have errors, fix the file, and import it again.
    
    ![Category Import page with completed Import Summary report.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_category_import.png)
6. (Optional) Cancel the import.
    1. In the Import Summary, click **Cancel**.
    2. Confirm the cancellation, click **Cancel Import**.
    3. Refresh the page for the Import Summary report to show an accurate count of categories updated prior to the cancellation.

#### See Also

- [CSV File Format for Importing Category Data for a Store](https://help.salesforce.com/s/articleView?id=commerce.comm_seo_category_urls.htm&language=en_US)