---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33eb83b504345601fd2661114ca421242cc89a408dde5a0ecccec49897aa0c5c
title: Export Commerce Data for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 394cab0c0cdc65ab47a0986687e470b73e8cddac761f538294877b38f1d6b8a6
description: Export up to 300,000 products to a CSV file. Only product columns, including product variations, are included in the export. Large exports can result in more than one CSV file. Filters and sorting applied to the product workspace are reflected in the export file. All product fields, both standard and custom, that appear in the workspace are included in the export file.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Export Commerce Data for B2B Stores

Export up to 300,000 products to a CSV file. Only product columns, including product variations, are included in the export. Large exports can result in more than one CSV file. Filters and sorting applied to the product workspace are reflected in the export file. All product fields, both standard and custom, that appear in the workspace are included in the export file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Exporting translations isn’t supported. Products are exported in the language in which they were created.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Merchandising** | **Products**.
3. Click **Export** from the dropdown menu.
4. Click **Start**.
    
    You’re notified when the export is complete.
5. To see the export status and download the CSV file, go to **Settings** | **Store** | **Export**.

The export and import CSV files use the same header format. To make bulk updates, you can edit the export CSV file and then use it as the import CSV file. See [Import Data Using a CSV File to a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_import_products_global.htm&release=264.0.0&type=5 "Import up to 10,000 products and related entities in bulk using a CSV file. Use the imported products in your B2B stores.").