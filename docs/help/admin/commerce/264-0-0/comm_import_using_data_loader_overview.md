---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09e16f41a1b82886264037e3ccf6a56bbb78843203e4b58676cb72e4d2d7c3c2
title: Import Using Data Loader
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_import_using_data_loader_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_import_using_data_loader_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5939ec779006cec848fed10b4ac6359164a14308e9a41dee76ae85ccb14cd630
description: We recommend that you use the CSV data import file to import data into the Commerce app. The commerce import file maintains the correct relationships between commerce objects and supports importing up to 10,000 products with nine images each, along with the required updates to records in related objects. Typically, more than 50,000 updates are required to related objects for 10,000 imported commerce products. However, if you want to bulk import more than 10,000 products with nine images each, you can use the Salesforce Data Loader tool.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Import Using Data Loader

We recommend that you use the CSV data import file to import data into the Commerce app. The commerce import file maintains the correct relationships between commerce objects and supports importing up to 10,000 products with nine images each, along with the required updates to records in related objects. Typically, more than 50,000 updates are required to related objects for 10,000 imported commerce products. However, if you want to bulk import more than 10,000 products with nine images each, you can use the Salesforce Data Loader tool.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

If you use Data Loader, you must explicitly maintain the correct relationship between objects. You can use Schema Builder to discover how objects are related. For information about how to use Schema Builder, see [Work with Schema Builder](https://trailhead.salesforce.com/content/learn/modules/data_modeling/schema_builder).

For information about using Data Loader, see [Data Loader](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/data_loader.htm).

#### See Also

- [Import Data Using a CSV File to a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_import_products_global.htm&release=264.0.0&type=5 "Import up to 10,000 products and related entities in bulk using a CSV file. Use the imported products in your B2B stores.")